import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { Calendar } from "lucide-react";
import { ApplicationJourney } from "./_components/application-journey/application-journey";

export default function ApplyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Apply to CCCS Warriors
            </h1>
            <p className="text-xl md:text-2xl">
              Take the first step toward a Christ-centered education
            </p>
          </div>
        </div>
      </section>

      {/* Tour Section */}
      <section id="tour" className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="h-10 w-10 text-white" />
            </div>
            <SectionHeading centered>Schedule a Campus Tour</SectionHeading>
            <p className="text-lg text-muted-foreground mb-8">
              We&apos;d love to show you around! Experience our classrooms, meet our teachers,
              and see what makes CCCS Warriors special. Tours are available Monday-Friday
              during school hours.
            </p>
            <p className="text-lg mb-8">
              Call us at{" "}
              <a href="tel:5207312100" className="text-cccs-purple-accent hover:underline font-semibold">
                (520) 731-2100
              </a>{" "}
              to schedule your personalized campus tour.
            </p>
            <CTAButton href="tel:5207312100" variant="primary" size="lg">
              Call to Schedule Tour
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Application Journey */}
      <ApplicationJourney />
    </>
  );
}
