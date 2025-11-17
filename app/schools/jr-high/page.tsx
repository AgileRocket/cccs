import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { Brain, Compass, Shield, Rocket } from "lucide-react";

export const metadata: Metadata = {
  title: "Junior High",
  description: "Navigating adolescence with purpose at CCCS Junior High. Grades 6-8 in a supportive, Christ-centered community.",
};

export default function JrHighPage() {
  return (
    <>
      {/* Hero Section with Video */}
      <section className="relative h-[60vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/videos/jrhigh-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/jrhigh_compressed.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-4xl text-white">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Junior High
            </h1>
            <p className="text-2xl md:text-3xl mb-6">
              Navigating Adolescence with Purpose
            </p>
            <p className="text-xl mb-8">
              Grades 6-8 • Ages 11-14
            </p>
            <CTAButton href="/admissions/apply#tour" variant="secondary" size="lg">
              Schedule a Tour
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>
              Growing in Faith, Character, and Knowledge
            </SectionHeading>
            <p className="text-xl text-center text-muted-foreground leading-relaxed mb-8">
              Junior high students face unique challenges as they grow into young adults.
              Our program provides strong academic rigor, meaningful mentorship, and a
              supportive community where students discover their identity in Christ while
              developing the skills and character needed for high school and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="Supporting students through critical years">
            Junior High Distinctives
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Academic Challenge
              </h3>
              <p className="text-lg text-muted-foreground">
                Rigorous college-prep curriculum with honors options prepares students for
                high school success. Advanced coursework in core subjects builds critical
                thinking and study skills.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Compass className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Identity Formation
              </h3>
              <p className="text-lg text-muted-foreground">
                Biblical worldview instruction helps students understand who they are in
                Christ. Daily chapel, small group discussions, and mentorship guide spiritual
                growth during these formative years.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Safe Community
              </h3>
              <p className="text-lg text-muted-foreground">
                A supportive environment where students can ask questions, make mistakes,
                and grow. Strong anti-bullying culture and caring teachers create a place
                where every student belongs.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Rocket className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Leadership Development
              </h3>
              <p className="text-lg text-muted-foreground">
                Student government, ministry teams, and service projects help students
                discover their gifts and learn to lead with integrity and servant hearts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <SectionHeading centered>Curriculum Overview</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Core Academics
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Advanced Language Arts</li>
                  <li>• Pre-Algebra & Algebra I</li>
                  <li>• Life Science & Earth Science</li>
                  <li>• World History & Geography</li>
                  <li>• Bible & Apologetics</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Electives & Enrichment
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Digital Arts & Technology</li>
                  <li>• Band & Worship Arts</li>
                  <li>• Physical Education & Sports</li>
                  <li>• Leadership & Communication</li>
                  <li>• Robotics & STEM</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Character & Faith
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Biblical Worldview Training</li>
                  <li>• Chapel & Worship</li>
                  <li>• Small Group Discipleship</li>
                  <li>• Service & Missions</li>
                  <li>• Mentorship Programs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Life */}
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
                  Competitive sports teams including basketball, volleyball, soccer, and
                  track. Learn teamwork, discipline, and sportsmanship.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                  Fine Arts
                </h3>
                <p className="text-muted-foreground">
                  Band, choir, drama, and visual arts programs help students discover and
                  develop their creative talents.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                  Student Leadership
                </h3>
                <p className="text-muted-foreground">
                  Student government, worship team, and ministry opportunities develop
                  leadership skills and servant hearts.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                  Special Events
                </h3>
                <p className="text-muted-foreground">
                  Retreats, mission trips, field studies, and social events create lasting
                  memories and deep friendships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cccs-purple-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Help Your Student Thrive
            </h2>
            <p className="text-xl mb-8">
              See how our junior high program equips students to navigate these
              critical years with confidence, character, and faith.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/admissions/apply#tour" variant="secondary" size="lg">
                Schedule a Tour
              </CTAButton>
              <CTAButton href="/admissions/apply" variant="outline" size="lg">
                Apply Now
              </CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
