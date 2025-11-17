import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { BookOpen, Heart, Users, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Elementary School",
  description: "Building foundations of faith and learning at CCCS Elementary School. Grades K-5 in a nurturing, Christ-centered environment.",
};

export default function ElementaryPage() {
  return (
    <>
      {/* Hero Section with Video */}
      <section className="relative h-[60vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/videos/elementary-poster.jpeg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/elementary_compressed.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-4xl text-white">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Elementary School
            </h1>
            <p className="text-2xl md:text-3xl mb-6">
              Building Foundations of Faith and Learning
            </p>
            <p className="text-xl mb-8">
              Grades K-5 • Ages 5-11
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
              Where Learning Comes Alive
            </SectionHeading>
            <p className="text-xl text-center text-muted-foreground leading-relaxed mb-8">
              Our elementary program creates a nurturing environment where young students
              develop strong academic skills while growing in their relationship with Christ.
              Through engaging, hands-on learning experiences, we lay the groundwork for
              lifelong success in faith, character, and scholarship.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="What makes our elementary program special">
            Elementary Distinctives
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Heart className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Nurturing Environment
              </h3>
              <p className="text-lg text-muted-foreground">
                Small class sizes ensure every child receives individual attention and care.
                Our teachers know each student by name and nurture their unique gifts and abilities.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Strong Academics
              </h3>
              <p className="text-lg text-muted-foreground">
                Rigorous curriculum in reading, math, science, and social studies prepares
                students for future academic success while integrating biblical truth in every subject.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Faith Formation
              </h3>
              <p className="text-lg text-muted-foreground">
                Daily Bible instruction, chapel services, and scripture memory help young
                hearts fall in love with Jesus and establish a foundation of faith.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Creative Learning
              </h3>
              <p className="text-lg text-muted-foreground">
                Art, music, physical education, and hands-on activities engage young minds
                and help students discover their God-given talents and interests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <SectionHeading centered>Curriculum Highlights</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Core Subjects
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Language Arts & Reading</li>
                  <li>• Mathematics</li>
                  <li>• Science & Discovery</li>
                  <li>• Social Studies</li>
                  <li>• Bible & Character Education</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Enrichment
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Music & Worship</li>
                  <li>• Art & Creativity</li>
                  <li>• Physical Education</li>
                  <li>• Technology & STEM</li>
                  <li>• Library & Research Skills</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Spiritual Growth
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Daily Bible Instruction</li>
                  <li>• Weekly Chapel Services</li>
                  <li>• Scripture Memory</li>
                  <li>• Prayer & Devotions</li>
                  <li>• Service & Missions Focus</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Life */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>A Day in Elementary</SectionHeading>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Each day begins with morning assembly and prayer, followed by core academic
                instruction in the morning when young minds are most alert. After lunch and
                recess, students engage in enrichment activities like art, music, PE, and STEM.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The day includes chapel once a week, regular scripture memory practice, and
                opportunities for hands-on learning. Our balanced schedule provides structure
                while allowing time for exploration, creativity, and play—essential elements
                of childhood development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cccs-purple-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Give Your Child a Strong Start
            </h2>
            <p className="text-xl mb-8">
              Discover how our elementary program can nurture your child&apos;s
              faith, character, and love for learning.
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
