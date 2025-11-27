import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MagnetizeButton } from "./ui/magnetize-button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export const Contact = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Detect mobile devices and adjust parallax intensity
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Set up scroll tracking for Contact section
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Disable parallax if user prefers reduced motion, otherwise adjust for mobile
  const mobileFactor = prefersReducedMotion ? 0 : (isMobile ? 0.5 : 1);

  // Parallax transforms for form container (subtle movement)
  const formY = useTransform(scrollYProgress, [0, 1], ["0%", `${-10 * mobileFactor}%`]);

  // Parallax transforms for background decorative elements (slower movement)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", `${30 * mobileFactor}%`]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.5, 0.3]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Organizar a mensagem formatada
    const formattedMessage = `Olá! Meu nome é ${formData.name}.\n\nMeu email: ${formData.email}\n\nGostaria de falar sobre:\n${formData.message}`;
    
    // Enviar via WhatsApp
    const phoneNumber = "258846148256";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(formattedMessage)}`;
    
    // Abrir WhatsApp em nova aba
    window.open(whatsappURL, '_blank');
    
    // Feedback para o usuário
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Redirecionando para WhatsApp!",
        description: "Sua mensagem foi preparada e você será redirecionado.",
      });
      setFormData({ name: "", email: "", message: "" });
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-secondary/30 relative overflow-hidden">
      {/* Background decorative elements with parallax */}
      <motion.div
        style={{ y: bgY, opacity: bgOpacity, transform: 'translate3d(0, 0, 0)' }}
        className="absolute inset-0 pointer-events-none parallax-element"
      >
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-4 max-w-2xl relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-6xl font-display font-black mb-4 gradient-text">
            Entre em Contato
          </h2>
          <p className="text-xl text-muted-foreground">
            Tem um projeto em mente? Vamos criar algo incrível juntos!
          </p>
        </div>

        {/* Form container with subtle parallax */}
        <motion.form
          onSubmit={handleSubmit}
          style={{ y: formY, transform: 'translate3d(0, 0, 0)' }}
          className="space-y-6 animate-slide-up delay-100 motion-safe"
        >
          <div>
            <Input
              type="text"
              name="name"
              placeholder="Seu Nome"
              value={formData.name}
              onChange={handleChange}
              required
              className="h-14 text-lg border-2 focus:border-primary"
            />
          </div>
          <div>
            <Input
              type="email"
              name="email"
              placeholder="Seu Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="h-14 text-lg border-2 focus:border-primary"
            />
          </div>
          <div>
            <Textarea
              name="message"
              placeholder="Sua Mensagem"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="text-lg border-2 focus:border-primary resize-none"
            />
          </div>
          <MagnetizeButton
            type="submit"
            size="lg"
            disabled={isLoading}
            className="w-full bg-gradient-primary hover:opacity-90 text-white font-bold text-lg py-6 glow-primary"
            particleCount={15}
          >
            {isLoading ? (
              "Enviando..."
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Enviar Mensagem
              </>
            )}
          </MagnetizeButton>
        </motion.form>
      </div>
    </section>
  );
};
