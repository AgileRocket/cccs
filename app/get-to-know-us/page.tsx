import { Metadata } from "next";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { teachers } from "@/lib/people-data";
import { TeacherGrid } from "./_components/teacher-grid";

export const metadata: Metadata = {
  title: "Get to Know Us",
  description: "Meet the dedicated teachers and staff at Calvary Christian School who are committed to Christ-centered education and nurturing your child's growth.",
};

export default function GetToKnowUsPage() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full py-16 px-4"
        style={{
          background: 'radial-gradient(ellipse at center, #d0bfdd 0%, #e0d5ea 40%, #f0ebf5 100%)'
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div className="relative rounded-2xl overflow-hidden" style={{ height: '500px' }}>
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: 'url(/graphics/photos/get_to_know_us/calvary-131.jpg)',
              }}
            />

            {/* Text Overlay */}
            <div className="relative h-full flex items-center justify-center z-10">
              <div className="text-center text-white px-4">
                <p
                  className="text-xl md:text-2xl font-accent mb-4 tracking-wider"
                  style={{ textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 0, 0, 0.6)' }}
                >
                  love god • love people • love out loud
                </p>
                <h1
                  className="text-5xl md:text-6xl font-heading font-bold"
                  style={{ textShadow: '3px 3px 10px rgba(0, 0, 0, 0.9), 0 0 25px rgba(0, 0, 0, 0.7)' }}
                >
                  Get to Know Us
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading centered>Meet Our Teachers</SectionHeading>
            <p className="text-xl text-center text-muted-foreground leading-relaxed mb-12">
              Our dedicated staff is committed to providing a Christ-centered education
              that nurtures spiritual growth, academic excellence, and personal development.
              Each member of our team brings passion, experience, and a heart for serving
              students and families.
            </p>
          </div>
        </div>
      </section>

      {/* Teachers Grid Section */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <TeacherGrid teachers={teachers} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cccs-purple-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Join Our Community
            </h2>
            <p className="text-xl mb-8">
              Experience the difference of a Christ-centered education where your
              child can thrive spiritually, academically, and socially.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/admissions/apply" variant="secondary" size="lg">
                Apply Now
              </CTAButton>
              <CTAButton href="/contact" variant="outline" size="lg">
                Contact Us
              </CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
