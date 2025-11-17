import { HeroSection } from "@/components/ui/hero-section";
import { ContentCard } from "@/components/ui/content-card";
import { CTAButton } from "@/components/ui/cta-button";
import { SectionHeading } from "@/components/ui/section-heading";

export default function Home() {
  return (
    <>
      {/* Hero Section with Video Background */}
      <HeroSection
        backgroundVideo="/home/hero_vid_compressed.mp4"
        className="min-h-[100vh] -mt-28"
      >
        <div className="container mx-auto px-4 py-32">
          <div className="max-w-4xl mx-auto text-white">
            <p className="text-xl md:text-2xl font-accent mb-6 tracking-wider">
              love god • love people • love out loud
            </p>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
              Calvary Christian School
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Because Jesus is real, we are a family of faith, fully engaged,
              allowing the Spirit to transform our students through learning
              that is Godly, relational, and reproducible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton href="/about" variant="primary" size="lg">
                Get to Know Us
              </CTAButton>
              <CTAButton href="/admissions/apply#tour" variant="outline" size="lg">
                Schedule a Tour
              </CTAButton>
            </div>
          </div>
        </div>
      </HeroSection>

      {/* Mission Values Section */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered>
            Our Core Values
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                title: "Devotional",
                description: "Grounded in faith and Scripture, nurturing a deep relationship with God",
              },
              {
                title: "Relational",
                description: "Building authentic connections within our community of believers",
              },
              {
                title: "Missional",
                description: "Living out our faith with purpose and sharing God's love with others",
              },
              {
                title: "Reproducible",
                description: "Empowering students to pass on their faith and values to future generations",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-lg p-6 shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schools Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="Discover the right program for your student">
            Our Schools
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <ContentCard
              title="Elementary School"
              image="/home/elementary_photo_btn.jpg"
              href="/schools/elementary"
              imageClassName="h-80"
            />
            <ContentCard
              title="Junior High"
              image="/home/jr_high_btn.jpg"
              href="/schools/jr-high"
              imageClassName="h-80"
            />
            <ContentCard
              title="High School"
              image="/home/high_school_btn.jpg"
              href="/schools/high-school"
              imageClassName="h-80"
            />
          </div>
        </div>
      </section>

      {/* Mission Video Section */}
      <section className="py-20 bg-cccs-purple-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <SectionHeading centered className="text-white [&>h2]:text-white">
              Our Mission
            </SectionHeading>
            <div className="aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video
                controls
                poster="/videos/mission-poster.jpg"
                className="w-full h-full"
              >
                <source src="/videos/mission_compressed.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-cccs-purple-primary mb-6">
              Join Our Community
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Experience a Christ-centered education where students thrive spiritually,
              academically, and socially.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/admissions/apply" variant="primary" size="lg">
                Apply Now
              </CTAButton>
              <CTAButton href="/contact" variant="secondary" size="lg">
                Contact Us
              </CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
