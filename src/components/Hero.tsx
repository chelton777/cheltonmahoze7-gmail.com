import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import heroImage from "@/assets/hero-bg.jpg";
import profileAvatar from "@/assets/profile-avatar.jpg";

export const Hero = () => {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover opacity-40 dark:opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-float delay-300" />

      {/* Content */}
      <div className="container mx-auto px-4 text-center z-10">
        <div className="animate-slide-up">
          {/* Profile Avatar */}
          <div className="flex justify-center mb-8">
            <Avatar className="w-32 h-32 border-4 border-primary glow-primary">
              <AvatarImage src={profileAvatar} alt="Chelton Mahoze" />
              <AvatarFallback className="text-4xl font-bold bg-gradient-primary text-white">CM</AvatarFallback>
            </Avatar>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black mb-6">
            <span className="block">Hi, I'm</span>
            <span className="gradient-text">Chelton Mahoze</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up delay-100">
            Creative Developer & Designer crafting{" "}
            <span className="gradient-text-accent font-bold">bold digital experiences</span> with
            modern web technologies
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-slide-up delay-200">
            <Button
              size="lg"
              className="bg-gradient-primary hover:opacity-90 text-white font-bold text-lg px-8 py-6 glow-primary"
              onClick={scrollToProjects}
            >
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold text-lg px-8 py-6 border-2"
              onClick={() =>
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get In Touch
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 animate-slide-up delay-300">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:hello@cheltonmahoze.com"
              className="hover:scale-125 transition-transform"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        <button
          onClick={scrollToProjects}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          aria-label="Scroll to projects"
        >
          <ArrowDown className="w-8 h-8 text-primary" />
        </button>
      </div>
    </section>
  );
};
