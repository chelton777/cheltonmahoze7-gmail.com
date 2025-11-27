import { useState, useEffect } from "react";
import Dock from "@/components/ui/dock-new";
import { Home, FileText, User, Mail, SunMoon } from "lucide-react";
import curriculumPDF from "@/assets/Chelton Da Graça Mahoze Muando .pdf";

export const AppleStyleDock = () => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const downloadCurriculum = () => {
    const link = document.createElement("a");
    link.href = curriculumPDF;
    link.download = "Chelton_Mahoze_Curriculo.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const dockItems = [
    {
      icon: Home,
      label: "Início",
      onClick: () => scrollToSection("#home"),
    },
    {
      icon: FileText,
      label: "Currículo",
      onClick: downloadCurriculum,
    },
    {
      icon: User,
      label: "Sobre",
      onClick: () => scrollToSection("#about"),
    },
    {
      icon: Mail,
      label: "Contato",
      onClick: () => scrollToSection("#contact"),
    },
    {
      icon: SunMoon,
      label: "Tema",
      onClick: toggleTheme,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
      <div className="pointer-events-auto">
        <Dock items={dockItems} />
      </div>
    </div>
  );
};
