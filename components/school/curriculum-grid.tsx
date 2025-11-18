import { SectionHeading } from "@/components/ui/section-heading";
import type { CurriculumCategory } from "@/lib/school-data";

interface CurriculumGridProps {
  heading: string;
  categories: CurriculumCategory[];
}

export function CurriculumGrid({ heading, categories }: CurriculumGridProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <SectionHeading centered>{heading}</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {categories.map((category, index) => (
              <div key={index}>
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
        </div>
      </div>
    </section>
  );
}
