import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
import { PhotoTickerSection } from "@/components/school/photo-ticker-section";
import { FeatureGrid } from "@/components/school/feature-grid";
import { CurriculumGrid } from "@/components/school/curriculum-grid";
import { SchoolCTA } from "@/components/school/school-cta";
import { jrHighData } from "@/lib/school-data";
import { jrHighPhotos } from "@/lib/school-photo-config";

export const metadata: Metadata = {
  title: "Junior High",
  description:
    "Navigating adolescence with purpose at CCCS Junior High. Grades 6-8 in a supportive, Christ-centered community.",
};

export default function JrHighPage() {
  const data = jrHighData;
  const photos = jrHighPhotos;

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

      {/* Photo Ticker Row 1 */}
      <PhotoTickerSection imageSets={[photos.tickerRows[0]]} />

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

      {/* Student Life & Activities */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>Student Life & Activities</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                  Athletics
                </h3>
                <p className="text-muted-foreground">
                  Competitive sports teams including basketball, volleyball,
                  soccer, and track. Learn teamwork, discipline, and
                  sportsmanship.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                  Fine Arts
                </h3>
                <p className="text-muted-foreground">
                  Band, choir, drama, and visual arts programs help students
                  discover and develop their creative talents.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                  Student Leadership
                </h3>
                <p className="text-muted-foreground">
                  Student government, worship team, and ministry opportunities
                  develop leadership skills and servant hearts.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                  Special Events
                </h3>
                <p className="text-muted-foreground">
                  Retreats, mission trips, field studies, and social events
                  create lasting memories and deep friendships.
                </p>
              </div>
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
