import { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
import { PhotoTickerSection } from "@/components/school/photo-ticker-section";
import { FeatureGrid } from "@/components/school/feature-grid";
import { CurriculumGrid } from "@/components/school/curriculum-grid";
import { SchoolCTA } from "@/components/school/school-cta";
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

      {/* Student Life & Activities */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading centered>Beyond the Classroom</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-12">
            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Athletics
              </h3>
              <p className="text-muted-foreground">
                Competitive sports including basketball, volleyball, soccer,
                track, and more. Develop teamwork and character.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Fine Arts
              </h3>
              <p className="text-muted-foreground">
                Band, choir, drama, visual arts, and digital media programs
                showcase student creativity and talent.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Clubs & Activities
              </h3>
              <p className="text-muted-foreground">
                National Honor Society, student government, robotics, yearbook,
                and more.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Mission Trips
              </h3>
              <p className="text-muted-foreground">
                Annual mission trips to serve communities and share the gospel
                locally and around the world.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Leadership Development
              </h3>
              <p className="text-muted-foreground">
                Student leadership programs, worship teams, and discipleship
                groups develop servant leaders.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Special Events
              </h3>
              <p className="text-muted-foreground">
                Homecoming, prom, class trips, career fairs, and senior
                activities create lasting memories.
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
