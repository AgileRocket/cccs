import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
import { SchoolWelcome } from "@/components/school/school-welcome";
import { SchoolGoals } from "@/components/school/school-goals";
import { PhotoTickerSection } from "@/components/school/photo-ticker-section";
import { FeatureGrid } from "@/components/school/feature-grid";
import { CurriculumGrid } from "@/components/school/curriculum-grid";
import { SchoolCTA } from "@/components/school/school-cta";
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

  return (
    <>
      {/* Hero Section with Video */}
      <SchoolHero
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        grades={data.hero.grades}
        videoSrc={data.hero.videoSrc}
        posterSrc={data.hero.posterSrc}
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
      <PhotoTickerSection imageSets={[photos.tickerRows[0]]} />

      {/* Goals Section */}
      {data.goals && (
        <SchoolGoals goals={data.goals.items} images={data.goals.images} />
      )}

      {/* Photo Ticker Row 2 - Same images, opposite direction */}
      <PhotoTickerSection imageSets={[photos.tickerRows[0]]} />

      {/* Key Features */}
      <FeatureGrid
        heading={data.features.heading}
        subtitle={data.features.subtitle}
        features={data.features.items}
      />

      {/* Curriculum Highlights */}
      <CurriculumGrid
        heading={data.curriculum.heading}
        categories={data.curriculum.categories}
      />

      {/* Daily Life */}
      {data.additionalSection && (
        <section className="py-20 bg-cccs-purple-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <SectionHeading centered>
                {data.additionalSection.heading}
              </SectionHeading>
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {data.additionalSection.content}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <SchoolCTA
        heading={data.cta.heading}
        description={data.cta.description}
      />
    </>
  );
}
