"use client";

import { useState, useEffect } from "react";
import { BookOpen, Sparkles, Calendar, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Sparkles,
  Calendar,
};

interface SectionNavProps {
  sections: {
    id: string;
    label: string;
    iconName: string;
  }[];
}

export function SchoolSectionNav({ sections }: SectionNavProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      // Show nav after scrolling past hero - check for actual hero section
      const heroHeight = window.innerHeight * 0.5; // 50vh hero height
      const shouldShow = window.scrollY > heroHeight;
      setIsVisible(shouldShow);

      // Add/remove class to body to control header styling
      if (shouldShow) {
        document.body.classList.add("section-nav-visible");
      } else {
        document.body.classList.remove("section-nav-visible");
      }

      // Determine active section based on scroll position
      const sectionElements = sections.map((section) =>
        document.getElementById(section.id)
      );

      let currentSection = "";
      for (const element of sectionElements) {
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection = element.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.classList.remove("section-nav-visible");
    };
  }, [sections]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Account for sticky nav height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (!isVisible) return null;

  return (
    <nav className="fixed top-24 left-0 right-0 z-40 animate-in slide-in-from-top duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-purple-100 backdrop-blur-md rounded-b-2xl border-x border-b border-border/20 px-6 py-3">
          <div className="flex justify-center items-center gap-2">
            {sections.map((section) => {
              const Icon = iconMap[section.iconName];
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-cccs-purple-primary text-white"
                      : "bg-white text-gray-700 hover:bg-cccs-purple-primary hover:text-white"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span className="text-sm">{section.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
