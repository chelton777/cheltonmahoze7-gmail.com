import { Code, Palette, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const skills = [
  {
    icon: Code,
    title: "Full-Stack Development",
    description:
      "Proficient in React, Node.js, TypeScript, and modern web technologies to build scalable applications",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Creating beautiful, intuitive interfaces with focus on user experience and modern design principles",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Ensuring fast, responsive applications with best practices in code optimization and SEO",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-6xl font-display font-black mb-4 gradient-text">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate developer and designer with{" "}
            <span className="gradient-text-accent font-bold">5+ years of experience</span> creating
            digital products that make a difference. I love turning complex problems into simple,
            beautiful, and intuitive solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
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

        <div className="text-center animate-slide-up delay-300">
          <h3 className="text-2xl font-display font-bold mb-6">Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "React",
              "TypeScript",
              "Node.js",
              "Next.js",
              "Tailwind CSS",
              "MongoDB",
              "PostgreSQL",
              "Docker",
              "AWS",
              "Figma",
            ].map((tech) => (
              <span
                key={tech}
                className="px-6 py-3 bg-secondary border-2 border-border rounded-xl font-bold hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
