import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { MagnetizeButton } from "./ui/magnetize-button";
import { PatternText } from "./ui/pattern-text";
import profileAvatar from "@/assets/profile-avatar.jpg";
import heroImage from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";
import curriculumPDF from "@/assets/Chelton Da Graça Mahoze Muando .pdf";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);

  // Detectar tema atual
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    
    checkTheme();
    
    // Observer para mudanças no tema
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const hero = heroRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const bg = bgRef.current;

    if (!hero || !content || !image || !bg) return;

    // Parallax para o fundo
    gsap.to(bg, {
      y: 200,
      opacity: 0.5,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    // Parallax para o conteúdo de texto
    gsap.to(content, {
      y: 150,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    // Parallax para a imagem (movimento mais lento)
    gsap.to(image, {
      y: 100,
      scale: 0.9,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);
  
  const downloadCurriculum = () => {
    const link = document.createElement("a");
    link.href = curriculumPDF;
    link.download = "Chelton_Mahoze_Curriculo.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  
  return <section ref={heroRef} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background decorative elements */}
      <div ref={bgRef} className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-8 py-12 z-10 max-w-7xl">
        <div className="bg-card rounded-3xl shadow-2xl p-20 relative overflow-hidden">
          {/* Grid Layout */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div ref={contentRef} className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  Olá, eu sou
                </p>
                <div className="overflow-hidden">
                  <PatternText 
                    text="CHELTON MAHOZE" 
                    className="text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-none gradient-text"
                  />
                </div>
              </div>

              <p className="text-lg text-muted-foreground max-w-lg">
                Olá, sou Chelton Mahoze, Designer UI/UX apaixonado por criar experiências digitais 
                funcionais, modernas e centradas no usuário. Neste portfólio, compartilho alguns dos 
                meus projetos, processos e soluções que desenvolvi ao longo da minha jornada. Bem-vindo.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <MagnetizeButton 
                  size="lg" 
                  className="bg-gradient-primary hover:opacity-90 text-white font-bold px-8"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  particleCount={10}
                >
                  Entre em Contato
                </MagnetizeButton>
                <MagnetizeButton 
                  size="lg" 
                  variant="outline" 
                  className="font-bold px-8 border-2"
                  onClick={downloadCurriculum}
                  particleCount={10}
                >
                  Baixar Currículo
                </MagnetizeButton>
              </div>
            </div>

            {/* Right Side - Profile Image */}
            <div ref={imageRef} className="relative -mt-32">
              <div className="relative z-10">
                <img 
                  src={isDark ? heroImage : profileAvatar} 
                  alt="Chelton Mahoze" 
                  className="w-full max-w-2xl mx-auto rounded-2xl object-cover transition-opacity duration-500"
                />
              </div>
            </div>
          </div>

          {/* Bottom Left - Logo */}
          <div className="absolute bottom-8 left-8">
            <img 
              src={logo} 
              alt="Logo" 
              className="w-16 h-16 object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>

          {/* Bottom Right - Social Links */}
          <div className="absolute bottom-8 right-8 flex gap-4">
            <a 
              href="https://github.com/chelton777" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/chelton-mahoze" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="mailto:cheltonmahoze7@gmail.com" 
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground">Scroll Mouse</span>
            <button 
              onClick={scrollToProjects} 
              className="animate-bounce"
              aria-label="Scroll to projects"
            >
              <ArrowDown className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>
      </div>
    </section>;
};