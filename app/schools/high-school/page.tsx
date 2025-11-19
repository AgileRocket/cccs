import { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
import { SchoolWelcome } from "@/components/school/school-welcome";
import { SchoolGoalsVertical } from "@/components/school/school-goals-vertical";
import { FeatureGrid } from "@/components/school/feature-grid";
import { CurriculumGrid } from "@/components/school/curriculum-grid";
import { SchoolCTA } from "@/components/school/school-cta";
import { SchoolSectionNav } from "@/components/school/school-section-nav";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { InfiniteTicker } from "@/components/ui/infinite-ticker";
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

      {/* Goals Section with Vertical Photos */}
      {data.goals && (
        <SchoolGoalsVertical
          goals={data.goals.items}
          photos={[...photos.tickerRows[0], ...photos.tickerRows[1]]}
        />
      )}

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

      {/* Events Section */}
      <section id="events" className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="CCHS events are designed to glorify Christ in every aspect, fostering spiritual growth and godly character while equipping students with practical, real-world experiences. Through these activities, students engage their faith, build community, and prepare to impact the world for God's Kingdom.">
            Events
          </SectionHeading>
        </div>
        <div className="mt-12">
          <InfiniteTicker
            events={[
              {
                title: "Washington DC Trip",
                description: "An educational adventure where students explore the nation's capital, deepening their understanding of history and government.",
                image: "/Schools/High School/events/washington_dc_trip.avif",
              },
              {
                title: "Senior Expo",
                description: "A showcase of seniors' talents, achievements, and future plans, highlighting their journey through high school.",
                image: "/Schools/High School/events/senior_expo.webp",
              },
              {
                title: "Graduation",
                description: "A milestone event honoring the accomplishments of seniors as they prepare to step confidently into their next phase of life.",
                image: "/Schools/High School/events/graduation.avif",
              },
              {
                title: "Christmas Lock-In",
                description: "A festive overnight gathering where students enjoy games, fellowship, and holiday cheer together.",
                image: "/Schools/High School/events/christmas_lock_in.webp",
              },
              {
                title: "Hero Day",
                description: "A celebration of American and biblical heroes who inspire courage, faith, and leadership in students' lives.",
                image: "/Schools/High School/events/hero_day.avif",
              },
              {
                title: "Warrior Walk",
                description: "A high-energy event where high school students unite to promote school pride and community connection.",
                image: "/Schools/High School/events/warrior_walk.avif",
              },
              {
                title: "Science Fair",
                description: "An exciting showcase of student innovation and discovery, where budding scientists present their projects and compete for recognition.",
                image: "/Schools/High School/events/science_fair.avif",
              },
              {
                title: "College Visits",
                description: "Students meet with representatives from colleges and universities to explore future opportunities and prepare for the next chapter of their education.",
                image: "/Schools/High School/events/college_visits.webp",
              },
              {
                title: "Mission Trips",
                description: "Life-changing opportunities for students to serve others, share God's love, and grow in their faith through outreach.",
                image: "/Schools/High School/events/mission_trips.avif",
              },
              {
                title: "Winter Formal",
                description: "An elegant evening of fellowship and fun, where students come together to celebrate with style and joy.",
                image: "/Schools/High School/events/winter_formal.avif",
              },
              {
                title: "Prom",
                description: "A memorable night of celebration and camaraderie as high school students gather for a formal, end-of-year event.",
                image: "/Schools/High School/events/prom.webp",
              },
            ]}
            speed={50}
          />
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

      {/* CTA Section */}
      <SchoolCTA
        heading={data.cta.heading}
        description={data.cta.description}
      />
    </>
  );
}
