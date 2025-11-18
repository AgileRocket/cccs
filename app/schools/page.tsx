import { Metadata } from "next";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Our Schools",
  description: "Discover Elementary, Junior High, and High School programs at Calvary Christian School.",
};

export default function SchoolsPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/admissions/Apply/calvary-096.jpg"
        className="h-[50vh]"
      >
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-white">
            <h1 className="text-5xl md:text-6xl font-heading font-bold">
              Our Schools
            </h1>
            <p className="text-xl md:text-2xl mt-4">
              Excellence at every level
            </p>
          </div>
        </div>
      </HeroSection>

      {/* Schools Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="Find the right program for your student">
            Three Divisions, One Mission
          </SectionHeading>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto mt-16">
            {/* Elementary */}
            <div className="group">
              <a href="/schools/elementary" className="block">
                <div className="relative h-80 rounded-lg overflow-hidden mb-6">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/videos/elementary-poster.jpeg"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  >
                    <source src="/videos/elementary_compressed.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-3xl font-heading font-bold text-white mb-2">
                      Elementary School
                    </h3>
                    <p className="text-white/90">Building foundations of faith and learning</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our elementary program creates a nurturing environment where young
                  students develop strong academic skills while growing in their
                  relationship with Christ. Through engaging, hands-on learning, we
                  lay the groundwork for lifelong success.
                </p>
                <div className="mt-4 text-cccs-purple-accent font-medium group-hover:underline">
                  Learn More →
                </div>
              </a>
            </div>

            {/* Junior High */}
            <div className="group">
              <a href="/schools/jr-high" className="block">
                <div className="relative h-80 rounded-lg overflow-hidden mb-6">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/videos/jrhigh-poster.jpg"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  >
                    <source src="/videos/jrhigh_compressed.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-3xl font-heading font-bold text-white mb-2">
                      Junior High
                    </h3>
                    <p className="text-white/90">Navigating adolescence with purpose</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Junior high students face unique challenges as they grow into young
                  adults. Our program provides strong academic rigor, meaningful
                  mentorship, and a supportive community where students discover their
                  identity in Christ.
                </p>
                <div className="mt-4 text-cccs-purple-accent font-medium group-hover:underline">
                  Learn More →
                </div>
              </a>
            </div>

            {/* High School */}
            <div className="group">
              <a href="/schools/high-school" className="block">
                <div className="relative h-80 rounded-lg overflow-hidden mb-6">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/videos/high-poster.jpg"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  >
                    <source src="/videos/high_compressed.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-3xl font-heading font-bold text-white mb-2">
                      High School
                    </h3>
                    <p className="text-white/90">Preparing for college and beyond</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our high school program challenges students with college-prep
                  coursework while equipping them with a biblical worldview. Students
                  graduate ready to excel academically and lead with integrity in
                  whatever path God calls them to.
                </p>
                <div className="mt-4 text-cccs-purple-accent font-medium group-hover:underline">
                  Learn More →
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose CCCS */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>Why Choose CCCS Warriors?</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Christ-Centered Education
                </h3>
                <p className="text-muted-foreground">
                  Faith integration in every subject, chapel services, and biblical worldview training.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Academic Excellence
                </h3>
                <p className="text-muted-foreground">
                  Rigorous curriculum preparing students for college and career success.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Strong Community
                </h3>
                <p className="text-muted-foreground">
                  Small class sizes, caring teachers, and a family-like atmosphere.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Character Development
                </h3>
                <p className="text-muted-foreground">
                  Emphasis on biblical values, servant leadership, and spiritual growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
