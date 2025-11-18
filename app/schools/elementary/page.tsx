import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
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

      {/* Photo Ticker Row 1 */}
      <PhotoTickerSection imageSets={[photos.tickerRows[0]]} />

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>{data.overview.heading}</SectionHeading>
            <p className="text-xl text-center text-muted-foreground leading-relaxed mb-8">
              {data.overview.content}
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <FeatureGrid
        heading={data.features.heading}
        subtitle={data.features.subtitle}
        features={data.features.items}
      />

      {/* Photo Ticker Row 2 */}
      <PhotoTickerSection imageSets={[photos.tickerRows[1]]} />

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
