import { SectionHeading } from "@/components/ui/section-heading";
import type { CurriculumCategory } from "@/lib/school-data";

interface CurriculumGridProps {
  heading: string;
  categories: CurriculumCategory[];
  showLink?: boolean;
  linkHref?: string;
}

export function CurriculumGrid({ heading, categories, showLink = false, linkHref }: CurriculumGridProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <SectionHeading centered>{heading}</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {categories.map((category, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  {category.title}
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Optional Link */}
          {showLink && linkHref && (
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
