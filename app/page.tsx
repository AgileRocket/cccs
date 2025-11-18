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
        className="min-h-[100vh] h-[100vh] -mt-28"
        centered={false}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 pr-8 md:pr-16 lg:pr-24 z-30">
          <h2 className="text-6xl font-heading font-medium leading-[1.4] tracking-[-0.04em] text-left" style={{ color: '#43274A' }}>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.1s_both]">Devotional</span>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.3s_both]">Relational</span>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.5s_both]">Missional</span>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.7s_both]">Reproducible</span>
          </h2>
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
