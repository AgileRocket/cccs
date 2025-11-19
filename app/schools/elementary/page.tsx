import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
import { SchoolWelcome } from "@/components/school/school-welcome";
import { SchoolGoals } from "@/components/school/school-goals";
import { PhotoTickerSection } from "@/components/school/photo-ticker-section";
import { CurriculumPhilosophy } from "@/components/school/curriculum-philosophy";
import { FeatureGrid } from "@/components/school/feature-grid";
import { CurriculumGrid } from "@/components/school/curriculum-grid";
import { SchoolCTA } from "@/components/school/school-cta";
import { SchoolSectionNav } from "@/components/school/school-section-nav";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { elementaryData } from "@/lib/school-data";
import { elementaryPhotos } from "@/lib/school-photo-config";

export const metadata: Metadata = {
  title: "Elementary School",
  description:
    "Building foundations of faith and learning at CCCS Elementary School. Grades K-5 in a nurturing, Christ-centered environment.",
};

export default function ElementaryPage() {
  const data = elementaryData;
  const photos = elementaryPhotos;

  const sections = [
    { id: "academics", label: "Academics", iconName: "BookOpen" },
    { id: "spiritual-life", label: "Spiritual Life", iconName: "Sparkles" },
    { id: "events", label: "Events", iconName: "Calendar" },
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

      {/* Elementary Distinctives */}
      <FeatureGrid
        heading={data.features.heading}
        subtitle={data.features.subtitle}
        features={data.features.items}
      />

      {/* Academics Section - Curriculum Philosophy */}
      {data.philosophy && (
        <div id="academics">
          <CurriculumPhilosophy
            heading={data.philosophy.heading}
            items={data.philosophy.items}
          />
        </div>
      )}

      {/* Spiritual Life Section */}
      {data.spiritualLife && (
        <section id="spiritual-life" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <SectionHeading centered>
                Spiritual Life
              </SectionHeading>
              <div className="bg-gray-50 rounded-lg p-8 shadow-lg">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {data.spiritualLife.content}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Events Section - Placeholder */}
      <section id="events" className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>
              Events
            </SectionHeading>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <p className="text-lg text-muted-foreground leading-relaxed text-center">
                Events content coming soon.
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
