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

        {/* Hero CTA Buttons */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 w-full max-w-2xl px-4">
          <div className="bg-white rounded-full shadow-2xl overflow-hidden">
            <div className="flex divide-x divide-gray-200">
              <a
                href="/admissions/apply#apply-steps"
                className="flex-1 px-8 py-4 text-center font-heading font-semibold text-base md:text-lg text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                TOUR
              </a>
              <a
                href="/admissions/apply"
                className="flex-1 px-8 py-4 text-center font-heading font-semibold text-base md:text-lg text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                APPLY
              </a>
              <a
                href="/contact"
                className="flex-1 px-8 py-4 text-center font-heading font-semibold text-base md:text-lg text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                CONTACT
              </a>
            </div>
          </div>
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
            <div className="absolute w-12 h-12 bg-cccs-purple-primary/10 rounded-lg animate-[float1_18s_ease-in-out_infinite]" style={{ top: '8%', left: '3%' }} />
            <div className="absolute w-10 h-10 bg-cccs-purple-accent/10 rounded-lg animate-[float2_22s_ease-in-out_infinite_1s]" style={{ top: '15%', left: '15%' }} />
            <div className="absolute w-14 h-14 bg-cccs-purple-primary/8 rounded-lg animate-[float3_26s_ease-in-out_infinite_3s]" style={{ top: '65%', left: '8%' }} />
            <div className="absolute w-8 h-8 bg-cccs-purple-accent/12 rounded-lg animate-[float4_20s_ease-in-out_infinite_2s]" style={{ top: '82%', left: '12%' }} />
            <div className="absolute w-16 h-16 bg-cccs-purple-primary/10 rounded-lg animate-[float5_24s_ease-in-out_infinite_4s]" style={{ top: '25%', right: '5%' }} />
            <div className="absolute w-11 h-11 bg-cccs-purple-accent/10 rounded-lg animate-[float1_28s_ease-in-out_infinite_2.5s]" style={{ top: '50%', right: '12%' }} />
            <div className="absolute w-9 h-9 bg-cccs-purple-primary/12 rounded-lg animate-[float2_19s_ease-in-out_infinite_1.5s]" style={{ top: '78%', right: '18%' }} />
            <div className="absolute w-13 h-13 bg-cccs-purple-accent/8 rounded-lg animate-[float3_25s_ease-in-out_infinite_3.5s]" style={{ top: '35%', left: '45%' }} />
            <div className="absolute w-10 h-10 bg-cccs-purple-primary/10 rounded-lg animate-[float4_21s_ease-in-out_infinite_0.5s]" style={{ top: '58%', left: '55%' }} />
            <div className="absolute w-12 h-12 bg-cccs-purple-accent/10 rounded-lg animate-[float5_23s_ease-in-out_infinite_2.8s]" style={{ top: '10%', right: '25%' }} />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content - Left Side */}
                <div className="space-y-6">
                  <h2 className="text-4xl md:text-5xl font-heading font-bold text-cccs-purple-primary uppercase tracking-tight">
                    Mission
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Because Jesus is real, we are a family of faith, fully engaged, allowing the Spirit to transform our students through learning that is Godly, relational, and reproducible.
                  </p>
                  <div className="pt-2">
                    <CTAButton href="/get-to-know-us" variant="primary" size="lg">
                      Get to Know Us
                    </CTAButton>
                  </div>
                </div>

                {/* Video - Right Side */}
                <div className="relative">
                  <div className="aspect-video rounded-lg overflow-hidden shadow-2xl">
                    <video
                      controls
                      poster="/videos/mission-poster.jpg"
                      className="w-full h-full"
                      aria-label="School mission statement video"
                      preload="metadata"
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
