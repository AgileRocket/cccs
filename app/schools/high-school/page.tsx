import { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
import { SchoolWelcome } from "@/components/school/school-welcome";
import { SchoolGoals } from "@/components/school/school-goals";
import { PhotoTickerSection } from "@/components/school/photo-ticker-section";
import { FeatureGrid } from "@/components/school/feature-grid";
import { CurriculumGrid } from "@/components/school/curriculum-grid";
import { SchoolCTA } from "@/components/school/school-cta";
import { SchoolSectionNav } from "@/components/school/school-section-nav";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { highSchoolData } from "@/lib/school-data";
import { highSchoolPhotos } from "@/lib/school-photo-config";

export const metadata: Metadata = {
  title: "High School",
  description:
    "Preparing for college and beyond at CCCS High School. Grades 9-12 with college-prep academics and biblical worldview training.",
};

export default function HighSchoolPage() {
  const data = highSchoolData;
  const photos = highSchoolPhotos;

  const sections = [
    { id: "spiritual-life", label: "Spiritual Life", iconName: "Sparkles" },
    { id: "events", label: "Events", iconName: "Calendar" },
    { id: "academics", label: "Academics", iconName: "BookOpen" },
  ];

  return (
    <>
      {/* Section Navigation - appears on scroll */}
      <SchoolSectionNav sections={sections} />

      {/* Scroll to Top Button */}
      <ScrollToTop />

      {/* Hero Section with Video */}
      <SchoolHero
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        grades={data.hero.grades}
        videoSrc={data.hero.videoSrc}
        posterSrc={data.hero.posterSrc}
        sections={sections}
      />

      {/* Welcome Section - Video + Text */}
      {data.welcome && (
        <SchoolWelcome
          videoSrc={data.welcome.videoSrc}
          posterSrc={data.welcome.posterSrc}
          paragraphs={data.welcome.paragraphs}
        />
      )}

      {/* Photo Ticker Row 1 */}
      <PhotoTickerSection imageSets={[photos.tickerRows[0]]} direction="right" />

      {/* Goals Section */}
      {data.goals && <SchoolGoals goals={data.goals.items} />}

      {/* Photo Ticker Row 2 - Different images, opposite direction */}
      <PhotoTickerSection imageSets={[photos.tickerRows[1]]} direction="left" />

      {/* High School Distinctives */}
      <FeatureGrid
        heading={data.features.heading}
        subtitle={data.features.subtitle}
        features={data.features.items}
      />

      {/* Spiritual Life Section */}
      {data.spiritualLife && (
        <section id="spiritual-life" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <SectionHeading centered>
                Spiritual Life
              </SectionHeading>
              <div className="bg-gray-50 rounded-lg p-8 shadow-lg">
                <p className="text-lg text-muted-foreground leading-relaxed text-center text-balance mb-6">
                  {data.spiritualLife.content}
                </p>
                <div className="text-center">
                  <a
                    href="/schools/high-school/spiritual-life"
                    className="inline-flex items-center gap-2 text-cccs-purple-primary hover:text-cccs-purple-accent font-semibold transition-colors"
                  >
                    Learn More About Spiritual Life
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Events Section - Placeholder */}
      <section id="events" className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="CCHS events are designed to glorify Christ in every aspect, fostering spiritual growth and godly character while equipping students with practical, real-world experiences. Through these activities, students engage their faith, build community, and prepare to impact the world for God's Kingdom.">
            Events
          </SectionHeading>
          <div className="bg-white rounded-lg p-8 shadow-lg mt-8 max-w-4xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed text-center">
              Events content coming soon.
            </p>
          </div>
        </div>
      </section>

      {/* Academics Section - Curriculum Grid */}
      <div id="academics">
        <CurriculumGrid
          heading={data.curriculum.heading}
          categories={data.curriculum.categories}
          showLink={true}
          linkHref="/schools/high-school/academics"
        />
      </div>

      {/* College & Career Partnerships */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered>College & Career Partnerships</SectionHeading>
          <div className="max-w-5xl mx-auto mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-lg p-8 flex flex-col items-center text-center">
                <div className="relative w-48 h-24 mb-4">
                  <Image
                    src="/Schools/High School/gcu_logo.jpg"
                    alt="Grand Canyon University"
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                  Grand Canyon University
                </h3>
                <p className="text-muted-foreground">
                  Partnership provides dual enrollment opportunities and
                  scholarship pathways for CCCS graduates.
                </p>
              </div>

              <div className="bg-white rounded-lg p-8 flex flex-col items-center text-center">
                <div className="relative w-48 h-24 mb-4">
                  <Image
                    src="/Schools/High School/Color-JTED-Logo-1024x548-1.png"
                    alt="JTED - Joint Technical Education District"
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                  JTED Programs
                </h3>
                <p className="text-muted-foreground">
                  Career and technical education in fields like healthcare,
                  engineering, culinary arts, and more.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-8">
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-4 text-center">
                College Counseling & Support
              </h3>
              <p className="text-lg text-muted-foreground text-center leading-relaxed">
                Our college counseling program guides students through the
                entire application process—from selecting schools to writing
                essays, securing financial aid, and making their final decision.
                We help students find the best-fit colleges that align with
                their academic goals, career aspirations, and faith journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <SchoolCTA
        heading={data.cta.heading}
        description={data.cta.description}
      />
    </>
  );
}
