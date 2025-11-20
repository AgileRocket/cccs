import { LucideIcon } from "lucide-react";

interface PhilosophyItem {
  icon: LucideIcon;
  title: string;
  description: string;
  details?: string[];
}

interface CurriculumPhilosophyProps {
  heading: string;
  items: PhilosophyItem[];
  showLink?: boolean;
  linkHref?: string;
}

export function CurriculumPhilosophy({ heading, items, showLink = false, linkHref = "/schools/elementary/academics" }: CurriculumPhilosophyProps) {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-cccs-purple-primary mb-4 whitespace-pre-line">
            {heading}
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Icon and Title */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-cccs-purple-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-cccs-purple-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-gray-900">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Optional Details List */}
                  {item.details && item.details.length > 0 && (
                    <ul className="space-y-2">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-600">
                          <span className="text-cccs-purple-accent">•</span>
                          <span className="text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Optional Link */}
          {showLink && (
            <div className="text-center mt-12">
              <a
                href={linkHref}
                className="inline-flex items-center gap-2 text-cccs-purple-primary hover:text-cccs-purple-accent font-semibold transition-colors"
              >
                Learn More About Academics
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
