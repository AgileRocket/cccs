import { SectionHeading } from "@/components/ui/section-heading";
import type { Feature } from "@/lib/school-data";

interface FeatureGridProps {
  heading: string;
  subtitle: string;
  features: Feature[];
}

export function FeatureGrid({ heading, subtitle, features }: FeatureGridProps) {
  return (
    <section className="py-20 bg-cccs-purple-light">
      <div className="container mx-auto px-4">
        <SectionHeading centered subtitle={subtitle}>
          {heading}
        </SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-8 shadow-lg">
                <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-lg text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
