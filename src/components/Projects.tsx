import { Carousel } from "./ui/carousel";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.png";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  {
    id: 1,
    title: "Plataforma E-Commerce",
    description:
      "Solução moderna de e-commerce com experiência de compra perfeita, construída com React e Node.js",
    image: project1,
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    id: 2,
    title: "Portfólio Criativo",
    description:
      "Site de portfólio impressionante apresentando trabalhos criativos com animações e transições marcantes",
    image: project2,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: 3,
    title: "App de Fitness",
    description:
      "Aplicativo de rastreamento de fitness mobile-first com planos de treino e análise de progresso",
    image: project3,
    tags: ["React Native", "Firebase", "Redux", "Chart.js"],
  },
  {
    id: 4,
    title: "IA de Criação Profissional",
    description:
      "Inteligência artificial desenvolvida por Chelton para criação automática de currículos, portfólios e sites personalizados",
    image: project4,
    tags: ["AI", "Machine Learning", "React", "Python", "OpenAI"],
  },
  {
    id: 5,
    title: "Marca Chelton Mahoze",
    description:
      "Identidade visual e branding completo da marca Chelton Mahoze, representando inovação e excelência em tecnologia",
    image: project5,
    tags: ["Branding", "Design", "Identidade Visual", "Logo"],
  },
];

export const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (titleRef.current) {
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "top 50%",
          scrub: 1,
        },
      });
    }

    if (carouselRef.current) {
      gsap.from(carouselRef.current, {
        y: 150,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: carouselRef.current,
          start: "top 80%",
          end: "top 40%",
          scrub: 1,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const slides = projects.map((project) => (
    <div
      key={project.id}
      className="border-2 border-border h-[600px] w-full relative overflow-hidden rounded-2xl bg-card text-card-foreground shadow-2xl"
    >
      <div className="w-full h-full overflow-hidden relative group">
        <img
          src={project.image}
          alt={project.title}
          className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
          <h3 className="text-3xl font-display font-bold mb-2 text-foreground">
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  ));

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-secondary/50 min-h-screen relative z-10">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-black mb-4 gradient-text">
            Projetos em Destaque
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore meus trabalhos mais recentes - onde criatividade encontra funcionalidade
          </p>
        </div>

        <div ref={carouselRef}>
          <Carousel slides={slides} options={{ loop: true }} />
        </div>
      </div>
    </section>
  );
};
