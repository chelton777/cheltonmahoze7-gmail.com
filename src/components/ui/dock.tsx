import React, { createContext, useContext, useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
  SpringOptions,
  AnimatePresence,
} from 'framer-motion';
import { cn } from '@/lib/utils';

// TypeScript type definitions
export type DockProps = {
  children: React.ReactNode;
  className?: string;
  distance?: number;
  panelHeight?: number;
  magnification?: number;
  spring?: SpringOptions;
};

export type DockItemProps = {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

export type DockLabelProps = {
  className?: string;
  children: React.ReactNode;
};

export type DockIconProps = {
  className?: string;
  children: React.ReactNode;
};

export type DocContextType = {
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  magnification: number;
  distance: number;
};

export type DockProviderProps = {
  children: React.ReactNode;
  value: DocContextType;
};

// Create DockContext
const DockContext = createContext<DocContextType | null>(null);

// DockProvider component
const DockProvider: React.FC<DockProviderProps> = ({ children, value }) => {
  return <DockContext.Provider value={value}>{children}</DockContext.Provider>;
};

// useDock custom hook with error handling
export const useDock = (): DocContextType => {
  const context = useContext(DockContext);
  if (!context) {
    throw new Error('useDock must be used within an DockProvider');
  }
  return context;
};

// Main Dock container component
export const Dock: React.FC<DockProps> = ({
  children,
  className,
  distance = 150,
  panelHeight = 64,
  magnification = 80,
  spring = { mass: 0.1, stiffness: 150, damping: 12 },
}) => {
  // Set up mouseX motion value
  const mouseX = useMotionValue(Infinity);

  // Set up isHovered motion value for dock height animation
  const isHovered = useMotionValue(false);

  // Calculate maxHeight based on magnification prop
  const maxHeight = magnification + panelHeight;

  // Implement height transformation using useTransform and useSpring
  const height = useTransform(isHovered, (hovered) =>
    hovered ? maxHeight : panelHeight
  );
  const animatedHeight = useSpring(height, spring);

  // Mouse event handlers to track cursor position
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    isHovered.set(true);
  };

  const handleMouseLeave = () => {
    mouseX.set(Infinity);
    isHovered.set(false);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ height: animatedHeight }}
      className={cn(
        'flex items-end gap-4 rounded-2xl bg-gray-50 dark:bg-neutral-900 px-4 pb-3',
        'overflow-x-auto scrollbar-none',
        className
      )}
      role="toolbar"
      aria-label="Application dock"
    >
      <DockProvider
        value={{
          mouseX,
          spring,
          magnification,
          distance,
        }}
      >
        {children}
      </DockProvider>
    </motion.div>
  );
};

// DockItem component with magnification
export const DockItem: React.FC<DockItemProps> = ({ className, children, onClick }) => {
  // Set up component with ref using useRef for DOM measurements
  const ref = useRef<HTMLDivElement>(null);

  // Destructure dock context values using useDock hook
  const { mouseX, spring, magnification, distance } = useDock();

  // Create isHovered motion value for tracking item hover state
  const isHovered = useMotionValue(false);

  // Use useTransform on mouseX to calculate distance from mouse to item center
  const widthTransform = useTransform(mouseX, (val) => {
    // Get item's bounding rectangle for position calculations
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 40 };
    
    // Calculate mouseDistance as: mouseX - itemX - itemWidth/2
    const itemX = bounds.x;
    const itemWidth = bounds.width;
    const mouseDistance = val - itemX - itemWidth / 2;

    // Create widthTransform using useTransform with distance array
    // [-distance, 0, distance] mapping to [40, magnification, 40]
    const absDistance = Math.abs(mouseDistance);
    
    if (absDistance > distance) {
      return 40;
    }
    
    // Linear interpolation between 40 and magnification based on distance
    const ratio = 1 - absDistance / distance;
    return 40 + (magnification - 40) * ratio;
  });

  // Apply spring physics to width using useSpring with context spring config
  const width = useSpring(widthTransform, spring);

  // Implement interaction handlers to update isHovered state
  const handleHoverStart = () => {
    isHovered.set(true);
  };

  const handleHoverEnd = () => {
    isHovered.set(false);
  };

  const handleFocus = () => {
    isHovered.set(true);
  };

  const handleBlur = () => {
    isHovered.set(false);
  };

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={onClick}
      tabIndex={0}
      role="button"
      aria-haspopup="true"
      className={cn(
        'flex aspect-square cursor-pointer items-center justify-center rounded-full',
        className
      )}
    >
      {/* Clone children elements and inject width and isHovered props */}
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, {
            width,
            isHovered,
          });
        }
        return child;
      })}
    </motion.div>
  );
};

// DockLabel tooltip component
export const DockLabel: React.FC<DockLabelProps & { isHovered?: MotionValue<boolean> }> = ({
  className,
  children,
  isHovered,
  ...rest
}) => {
  // Set up local isVisible state using useState
  const [isVisible, setIsVisible] = useState(false);

  // Use useEffect to subscribe to isHovered motion value changes
  useEffect(() => {
    if (!isHovered) return;

    // Subscribe to isHovered motion value changes
    const unsubscribe = isHovered.on('change', (latest) => {
      setIsVisible(latest);
    });

    // Clean up subscription on unmount
    return () => {
      unsubscribe();
    };
  }, [isHovered]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: -10 }}
          exit={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap',
            'rounded-md border border-gray-200 dark:border-neutral-900',
            'bg-gray-100 dark:bg-neutral-800 px-2 py-1 text-xs',
            className
          )}
          role="tooltip"
          {...rest}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// DockIcon component
export const DockIcon: React.FC<DockIconProps & { width?: MotionValue<number> }> = ({
  className,
  children,
  width,
  ...rest
}) => {
  // Use useTransform to calculate icon size as width / 2
  const iconSize = useTransform(width ?? new MotionValue(40), (w) => w / 2);

  return (
    <motion.div
      style={{ width: iconSize, height: iconSize }}
      className={cn('flex items-center justify-center', className)}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
