import { Code, Palette, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from "./ui/animated-slideshow";

const skills = [
  {
    icon: Code,
    title: "Desenvolvimento Full-Stack",
    description:
      "Proficiente em React, Node.js, TypeScript e tecnologias web modernas para construir aplicações escaláveis",
  },
  {
    icon: Palette,
    title: "Design UI/UX",
    description:
      "Criando interfaces bonitas e intuitivas com foco na experiência do usuário e princípios de design modernos",
  },
  {
    icon: Zap,
    title: "Otimização de Performance",
    description:
      "Garantindo aplicações rápidas e responsivas com melhores práticas em otimização de código e SEO",
  },
];

const TECH_SLIDES = [
  {
    id: "slide-1",
    title: "React & TypeScript",
    imageUrl:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
  },
  {
    id: "slide-2",
    title: "Node.js & APIs",
    imageUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
  },
  {
    id: "slide-3",
    title: "UI/UX Design",
    imageUrl:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
  },
  {
    id: "slide-4",
    title: "Database & Cloud",
    imageUrl:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=600&fit=crop",
  },
  {
    id: "slide-5",
    title: "DevOps & Docker",
    imageUrl:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=600&fit=crop",
  },
];

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const techRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (titleRef.current) {
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "top 50%",
          scrub: 1,
        },
      });
    }

    if (cardsRef.current) {
      gsap.from(cardsRef.current.children, {
        y: 150,
        opacity: 0,
        stagger: 0.2,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          end: "top 40%",
          scrub: 1,
        },
      });
    }

    if (techRef.current) {
      gsap.from(techRef.current, {
        y: 100,
        opacity: 0,
        scrollTrigger: {
          trigger: techRef.current,
          start: "top 80%",
          end: "top 50%",
          scrub: 1,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);
  
  return (
    <section id="about" className="py-20 relative overflow-hidden z-10" ref={sectionRef}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-black mb-4 gradient-text">
            Sobre Mim
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sou um desenvolvedor e designer apaixonado com{" "}
            <span className="gradient-text-accent font-bold">mais de 5 anos de experiência</span> criando
            produtos digitais que fazem a diferença. Adoro transformar problemas complexos em soluções
            simples, bonitas e intuitivas.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8 mb-16">
          {skills.map((skill, index) => (
            <Card
              key={skill.title}
              className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl animate-scale-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 glow-primary">
                  <skill.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">{skill.title}</h3>
                <p className="text-muted-foreground">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div ref={techRef} className="w-full py-12">
          <h3 className="text-2xl font-display font-bold mb-12 text-center">
            Tecnologias
          </h3>
          <HoverSlider className="place-content-center">
            <div className="flex flex-wrap items-center justify-center gap-12">
              <div className="flex flex-col space-y-4">
                {TECH_SLIDES.map((slide, index) => (
                  <TextStaggerHover
                    key={slide.title}
                    index={index}
                    className="cursor-pointer text-3xl md:text-4xl font-bold tracking-tight hover:text-primary transition-colors"
                    text={slide.title}
                  />
                ))}
              </div>
              <HoverSliderImageWrap className="w-full max-w-md h-80 rounded-2xl overflow-hidden shadow-2xl">
                {TECH_SLIDES.map((slide, index) => (
                  <div key={slide.id}>
                    <HoverSliderImage
                      index={index}
                      imageUrl={slide.imageUrl}
                      src={slide.imageUrl}
                      alt={slide.title}
                      className="size-full object-cover"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </HoverSliderImageWrap>
            </div>
          </HoverSlider>
        </div>
      </div>
    </section>
  );
};
