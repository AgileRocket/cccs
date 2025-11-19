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
import { InfiniteTicker } from "@/components/ui/infinite-ticker";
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

      {/* Elementary Distinctives */}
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
                    href="/schools/elementary/spiritual-life"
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
                  title: "Hero Day",
                  description: "A celebration of American and biblical heroes who inspire courage, faith, and leadership in students' lives.",
                  image: "/Schools/Elementary/events/hero_day.avif",
                },
                {
                  title: "Musical Theater",
                  description: "Students take the stage to showcase their talent and creativity in an entertaining theatrical performance.",
                  image: "/Schools/Elementary/events/musical_theater.avif",
                },
                {
                  title: "Science Fair",
                  description: "An exciting event where students present innovative projects and experiments, celebrating curiosity and discovery.",
                  image: "/Schools/Elementary/events/science_fair.avif",
                },
                {
                  title: "Rodeo Day",
                  description: "A lively day of fun activities with a Western flair, bringing the excitement of the rodeo to campus.",
                  image: "/Schools/Elementary/events/rodeo_day.avif",
                },
                {
                  title: "Mothers Day",
                  description: "A special occasion to honor and celebrate the love and dedication of moms in our community.",
                  image: "/Schools/Elementary/events/mothers_day.avif",
                },
                {
                  title: "Family Reading Night",
                  description: "A special evening where families come together to explore the joy of reading through stories, activities, and quality time.",
                  image: "/Schools/Elementary/events/family_reading_night.avif",
                },
                {
                  title: "Christmas Play",
                  description: "A heartwarming celebration of the season as students share the story of Christ's birth through drama and music.",
                  image: "/Schools/Elementary/events/christmas_play.avif",
                },
                {
                  title: "Warrior Walk",
                  description: "A fun-filled event promoting school spirit and health as students walk together in unity.",
                  image: "/Schools/Elementary/events/warrior_walk.avif",
                },
                {
                  title: "Pie and Praise",
                  description: "An evening of fellowship and thanksgiving, featuring delicious pie and heartfelt worship.",
                  image: "/Schools/Elementary/events/pie_and_praise.avif",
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
