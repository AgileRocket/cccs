"use client";

import { BookOpen, Sparkles, Calendar } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Sparkles,
  Calendar,
};

interface Section {
  id: string;
  label: string;
  iconName: string;
}

interface SchoolHeroProps {
  title: string;
  subtitle: string;
  grades: string;
  videoSrc: string;
  posterSrc: string;
  sections?: Section[];
}

export function SchoolHero({
  title,
  subtitle,
  grades,
  videoSrc,
  posterSrc,
  sections = [],
}: SchoolHeroProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative h-[50vh] overflow-hidden -mt-28">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={posterSrc}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center pt-16">
        <div className="max-w-4xl text-white">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
            {title}
          </h1>
          <p className="text-2xl md:text-3xl mb-6">{subtitle}</p>
          <p className="text-xl mb-8">{grades}</p>

          {/* Section Navigation Buttons */}
          {sections.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {sections.map((section) => {
                const Icon = iconMap[section.iconName];
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="flex items-center gap-2 px-6 py-3 bg-white/90 hover:bg-white text-cccs-purple-primary rounded-full font-medium transition-all hover:scale-105 cursor-pointer"
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
