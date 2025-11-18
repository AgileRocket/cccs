import { HeroSection } from "@/components/ui/hero-section";
import { ContentCard } from "@/components/ui/content-card";
import { CTAButton } from "@/components/ui/cta-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { BooksImage } from "@/components/ui/books-image";

export default function Home() {
  return (
    <>
      {/* Hero Section with Video Background - Fixed */}
      <HeroSection
        backgroundVideo="/home/hero_vid_compressed.mp4"
        centered={false}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 pr-4 sm:pr-8 md:pr-16 lg:pr-24 z-30">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-medium leading-[1.4] tracking-[-0.04em] text-left" style={{ color: '#43274A' }}>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.1s_both]">Devotional</span>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.3s_both]">Relational</span>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.5s_both]">Missional</span>
            <span className="block animate-[slideInRight_0.6s_ease-out_0.7s_both]">Reproducible</span>
          </h2>
        </div>
      </HeroSection>

      {/* Foreground - All scrollable content starting 300px from top */}
      <section className="relative z-30" style={{ paddingTop: '300px' }}>
        {/* Books image at the top of scrolling content */}
        <BooksImage />

        {/* Mission Video */}
        <div className="relative py-20 bg-white overflow-hidden">
          {/* Animated squares background */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute w-20 h-20 bg-cccs-purple-primary/10 rounded-lg animate-[float_20s_ease-in-out_infinite]" style={{ top: '10%', left: '5%' }} />
            <div className="absolute w-16 h-16 bg-cccs-purple-accent/10 rounded-lg animate-[float_25s_ease-in-out_infinite_2s]" style={{ top: '60%', left: '10%' }} />
            <div className="absolute w-24 h-24 bg-cccs-purple-primary/10 rounded-lg animate-[float_30s_ease-in-out_infinite_4s]" style={{ top: '30%', right: '8%' }} />
            <div className="absolute w-14 h-14 bg-cccs-purple-accent/10 rounded-lg animate-[float_22s_ease-in-out_infinite_1s]" style={{ top: '75%', right: '15%' }} />
            <div className="absolute w-18 h-18 bg-cccs-purple-primary/10 rounded-lg animate-[float_28s_ease-in-out_infinite_3s]" style={{ top: '45%', left: '50%' }} />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content - Left Side */}
                <div className="space-y-6">
                  <h2 className="text-4xl md:text-5xl font-heading font-bold text-cccs-purple-primary">
                    Our Mission
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    At Calvary Christian School, we are committed to providing an exceptional Christ-centered education that nurtures spiritual growth, academic excellence, and character development. We partner with families to equip students to love God, love people, and love out loud in every aspect of their lives.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Through our devotional, relational, missional, and reproducible approach, we prepare students to make a lasting impact for Christ in their communities and beyond.
                  </p>
                </div>

                {/* Video - Right Side */}
                <div className="relative">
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
            </div>
          </div>
        </div>

        {/* Mission Values */}
        <div className="py-20 bg-cccs-purple-light">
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
        </div>

        {/* Schools */}
        <div className="py-20 bg-white">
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
        </div>

        {/* CTA */}
        <div className="py-20 bg-white">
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
        </div>
      </section>
    </>
  );
}
