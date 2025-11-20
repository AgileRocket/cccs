import { CTAButton } from "@/components/ui/cta-button";

interface SchoolCTAProps {
  heading: string;
  description: string;
}

export function SchoolCTA({ heading, description }: SchoolCTAProps) {
  return (
    <section className="py-20 bg-cccs-purple-light">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-cccs-purple-primary">
            {heading}
          </h2>
          <p className="text-xl mb-8 text-gray-700">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/admissions/apply#tour" variant="primary" size="lg">
              Schedule a Tour
            </CTAButton>
            <CTAButton href="/admissions/apply" variant="secondary" size="lg">
              Apply Now
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
