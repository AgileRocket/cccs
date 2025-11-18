import { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { GraduationCap, Target, Globe, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "High School",
  description: "Preparing for college and beyond at CCCS High School. Grades 9-12 with college-prep academics and biblical worldview training.",
};

export default function HighSchoolPage() {
  return (
    <>
      {/* Hero Section with Video */}
      <section className="relative h-[60vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/videos/high-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/high_compressed.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-4xl text-white">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              High School
            </h1>
            <p className="text-2xl md:text-3xl mb-6">
              Preparing for College and Beyond
            </p>
            <p className="text-xl mb-8">
              Grades 9-12 • Ages 14-18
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
              Excellence in Academics, Faith, and Leadership
            </SectionHeading>
            <p className="text-xl text-center text-muted-foreground leading-relaxed mb-8">
              Our high school program challenges students with college-prep coursework while
              equipping them with a biblical worldview. Students graduate ready to excel
              academically and lead with integrity in whatever path God calls them to—whether
              college, career, military, or ministry.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="Preparing warriors for their next chapter">
            High School Distinctives
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                College Preparation
              </h3>
              <p className="text-lg text-muted-foreground">
                Rigorous AP and honors courses, SAT/ACT prep, college counseling, and
                partnerships with universities like GCU ensure students are ready for
                higher education.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Target className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Career Pathways
              </h3>
              <p className="text-lg text-muted-foreground">
                JTED career and technical education programs, internships, and career fairs
                help students explore vocational paths and gain real-world experience.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Globe className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Biblical Worldview
              </h3>
              <p className="text-lg text-muted-foreground">
                Apologetics, theology, and worldview training equip students to defend their
                faith and engage culture with wisdom, grace, and truth.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                <Trophy className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-3">
                Leadership Excellence
              </h3>
              <p className="text-lg text-muted-foreground">
                Student government, National Honor Society, worship leadership, and service
                projects develop character and prepare students to lead with integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <SectionHeading centered>Rigorous Academics</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Core Courses
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Advanced English & Literature</li>
                  <li>• Algebra II, Geometry, Pre-Calc</li>
                  <li>• Biology, Chemistry, Physics</li>
                  <li>• World History, US History, Gov&apos;t</li>
                  <li>• Theology & Apologetics</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Advanced Placement
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• AP English Language & Comp</li>
                  <li>• AP Calculus AB/BC</li>
                  <li>• AP Biology & Chemistry</li>
                  <li>• AP US History</li>
                  <li>• Honors courses available</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
                  Electives & Enrichment
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Fine Arts & Digital Media</li>
                  <li>• Business & Economics</li>
                  <li>• JTED Career Programs</li>
                  <li>• Spanish & Foreign Language</li>
                  <li>• Computer Science & Tech</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                  Partnership provides dual enrollment opportunities and scholarship pathways
                  for CCCS graduates.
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
                  Career and technical education in fields like healthcare, engineering,
                  culinary arts, and more.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-8">
              <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-4 text-center">
                College Counseling & Support
              </h3>
              <p className="text-lg text-muted-foreground text-center leading-relaxed">
                Our college counseling program guides students through the entire application
                process—from selecting schools to writing essays, securing financial aid, and
                making their final decision. We help students find the best-fit colleges that
                align with their academic goals, career aspirations, and faith journey.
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
                Competitive sports including basketball, volleyball, soccer, track, and more.
                Develop teamwork and character.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Fine Arts
              </h3>
              <p className="text-muted-foreground">
                Band, choir, drama, visual arts, and digital media programs showcase student
                creativity and talent.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Clubs & Activities
              </h3>
              <p className="text-muted-foreground">
                National Honor Society, student government, robotics, yearbook, and more.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Mission Trips
              </h3>
              <p className="text-muted-foreground">
                Annual mission trips to serve communities and share the gospel locally and
                around the world.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Leadership Development
              </h3>
              <p className="text-muted-foreground">
                Student leadership programs, worship teams, and discipleship groups develop
                servant leaders.
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6">
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                Special Events
              </h3>
              <p className="text-muted-foreground">
                Homecoming, prom, class trips, career fairs, and senior activities create
                lasting memories.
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
              Prepare for Your Future
            </h2>
            <p className="text-xl mb-8">
              Discover how our high school program equips students with the academics,
              character, and faith needed to thrive in college and beyond.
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
