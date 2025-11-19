import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { SchoolHero } from "@/components/school/school-hero";
import { SchoolWelcome } from "@/components/school/school-welcome";
import { SchoolGoals } from "@/components/school/school-goals";
import { PhotoTickerSection } from "@/components/school/photo-ticker-section";
import { FeatureGrid } from "@/components/school/feature-grid";
import { CurriculumPhilosophy } from "@/components/school/curriculum-philosophy";
import { SchoolCTA } from "@/components/school/school-cta";
import { SchoolSectionNav } from "@/components/school/school-section-nav";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { InfiniteTicker } from "@/components/ui/infinite-ticker";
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

      {/* Junior High Distinctives */}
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
                    href="/schools/jr-high/spiritual-life"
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
                title: "Grand Canyon Trip",
                description: "An educational adventure where students explore the beauty of the Grand Canyon and learn about its history and geology.",
                image: "/Schools/Junior High/events/grand_canyon.avif",
              },
              {
                title: "Glorieta Trip",
                description: "A transformative retreat where students grow spiritually, build friendships, and experience outdoor challenges.",
                image: "/Schools/Junior High/events/glorieta_trip.avif",
              },
              {
                title: "8th Grade Promotion",
                description: "A special ceremony celebrating the achievements of eighth graders as they prepare for the next chapter in their education.",
                image: "/Schools/Junior High/events/promotion.avif",
              },
              {
                title: "Christmas Play",
                description: "Junior high students bring the Christmas story to life with creativity, energy, and a focus on the true meaning of the season.",
                image: "/Schools/Junior High/events/christmas_play.avif",
              },
              {
                title: "Hero Day",
                description: "A meaningful day where students honor and learn from inspiring individuals who make a difference in their communities.",
                image: "/Schools/Junior High/events/hero_day.avif",
              },
              {
                title: "Science Fair",
                description: "Junior high students showcase their scientific research and creativity through innovative experiments and projects.",
                image: "/Schools/Junior High/events/science_fair.avif",
              },
              {
                title: "Warrior Walk",
                description: "A community-building event where students walk together, fostering unity and school spirit.",
                image: "/Schools/Junior High/events/warrior_walk.avif",
              },
              {
                title: "Pie and Praise",
                description: "An evening for junior high students to share gratitude, enjoy fellowship, and praise God with friends and family.",
                image: "/Schools/Junior High/events/pie_and_praise.avif",
              },
              {
                title: "Musical Theater",
                description: "A stage performance where junior high students display their dramatic and musical talents in a memorable production.",
                image: "/Schools/Junior High/events/musical_theater.avif",
              },
            ]}
            speed={50}
          />
        </div>
      </section>

      {/* Academics Section - Curriculum Philosophy */}
      {data.philosophy && (
        <div id="academics">
          <CurriculumPhilosophy
            heading={data.philosophy.heading}
            items={data.philosophy.items}
            showLink={true}
            linkHref="/schools/jr-high/academics"
          />
        </div>
      )}

      {/* CTA Section */}
      <SchoolCTA
        heading={data.cta.heading}
        description={data.cta.description}
      />
    </>
  );
}
