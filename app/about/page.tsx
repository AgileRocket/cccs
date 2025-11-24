import { Metadata } from "next";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Calvary Christian School's mission, vision, and commitment to Christ-centered education.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/admissions/Apply/calvary-155.jpg"
        className="h-[50vh]"
      >
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-white">
            <p className="text-xl md:text-2xl font-accent mb-4 tracking-wider">
              love god • love people • love out loud
            </p>
            <h1 className="text-5xl md:text-6xl font-heading font-bold">
              About CCCS Warriors
            </h1>
          </div>
        </div>
      </HeroSection>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>Our Mission</SectionHeading>
            <p className="text-xl text-center text-muted-foreground leading-relaxed mb-12">
              Because Jesus is real, we are a family of faith, fully engaged,
              allowing the Spirit to transform our students through learning
              that is <span className="font-semibold text-cccs-purple-primary">Godly</span>,{" "}
              <span className="font-semibold text-cccs-purple-primary">relational</span>, and{" "}
              <span className="font-semibold text-cccs-purple-primary">reproducible</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="The foundation of everything we do">
            Our Core Values
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-3xl font-heading font-bold text-cccs-purple-primary mb-4">
                Devotional
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are grounded in faith and Scripture, nurturing a deep, personal
                relationship with God. Our students learn to seek Him first in all
                things, building a foundation that will last a lifetime.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-3xl font-heading font-bold text-cccs-purple-primary mb-4">
                Relational
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe education happens best in the context of authentic
                relationships. Our community is built on love, respect, and genuine
                connections between students, teachers, and families.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-3xl font-heading font-bold text-cccs-purple-primary mb-4">
                Missional
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We live out our faith with purpose, teaching students to share God&apos;s
                love with others. Our Warriors are equipped to be salt and light in
                their communities and the world.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-3xl font-heading font-bold text-cccs-purple-primary mb-4">
                Reproducible
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We empower students to pass on their faith and values to future
                generations. The lessons learned at CCCS are designed to multiply
                and impact the world long after graduation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Philosophy */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>Our Vision</SectionHeading>
            <p className="text-lg text-center text-muted-foreground leading-relaxed mb-12">
              To develop students who are spiritually grounded, academically excellent,
              and equipped to impact their world for Christ. We envision a community
              where every student discovers their unique gifts and calling, growing in
              wisdom and character to become leaders who honor God.
            </p>

            <div className="bg-cccs-purple-light rounded-lg p-8 mt-12">
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-4 text-center">
                Our Approach to Education
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed text-center">
                At CCCS, we integrate faith and learning in every classroom. Our
                Christ-centered curriculum challenges students academically while
                nurturing their spiritual growth. We believe that true education
                transforms not just the mind, but the whole person—heart, soul, and spirit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cccs-purple-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Experience CCCS Warriors
            </h2>
            <p className="text-xl mb-8">
              See firsthand how we&apos;re transforming lives through Christ-centered education.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/admissions/apply#apply-steps" variant="secondary" size="lg">
                Schedule a Tour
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
