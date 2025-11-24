import { Metadata } from "next";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { teachers } from "@/lib/people-data";
import { TeacherGrid } from "./_components/teacher-grid";
import { Book, HandHeart, Users, Handshake, Heart, Sprout, MessageCircle, Lightbulb } from "lucide-react";

export const metadata: Metadata = {
  title: "Get to Know Us",
  description: "Meet the dedicated teachers and staff at Calvary Christian School who are committed to Christ-centered education and nurturing your child's growth.",
};

export default function GetToKnowUsPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/graphics/photos/get_to_know_us/calvary-131.jpg"
        className="h-[400px]"
      >
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-white">
            <p className="text-xl md:text-2xl font-accent mb-4 tracking-wider" style={{ textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 0, 0, 0.6)' }}>
              love god • love people • love out loud
            </p>
            <h1 className="text-5xl md:text-6xl font-heading font-bold" style={{ textShadow: '3px 3px 10px rgba(0, 0, 0, 0.9), 0 0 25px rgba(0, 0, 0, 0.7)' }}>
              Get to Know Us
            </h1>
          </div>
        </div>
      </HeroSection>

      {/* Our Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Our Vision
            </h2>
            <p className="text-lg text-center text-muted-foreground leading-relaxed">
              Because Jesus is real, we are a family of faith, fully engaged, allowing the Spirit to transform our students through learning that is Godly, relational, and reproducible.
            </p>
          </div>
        </div>
      </section>

      {/* School Culture Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2" style={{ color: '#4361ee' }}>
                Love God, Love People, Love Out Loud
              </h2>
              <p className="text-lg" style={{ color: '#4361ee' }}>
                School Culture
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Word and Worship */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <Book className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Word and Worship
                </h3>
                <p className="text-muted-foreground">
                  We trust in the Biblical God.
                </p>
              </div>

              {/* Worship */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <HandHeart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Worship
                </h3>
                <p className="text-muted-foreground">
                  We are empowered by and dependent on the Holy Spirit.
                </p>
              </div>

              {/* Community & Unity */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Community & Unity
                </h3>
                <p className="text-muted-foreground">
                  We partner with parents.
                </p>
              </div>

              {/* Philosophy & Community */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <Handshake className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Philosophy & Community
                </h3>
                <p className="text-muted-foreground">
                  We are all in, all the time, especially for each other.
                </p>
              </div>

              {/* Ethics & Sacrifice */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Ethics & Sacrifice
                </h3>
                <p className="text-muted-foreground">
                  We always give love, even when it hurts.
                </p>
              </div>

              {/* Grace & Formation */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Grace & Formation
                </h3>
                <p className="text-muted-foreground">
                  We are all in a process.
                </p>
              </div>

              {/* Communication & Grace */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Communication & Grace
                </h3>
                <p className="text-muted-foreground">
                  We keep clear relationships.
                </p>
              </div>

              {/* Wisdom & Understanding */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#43274A' }}>
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  Wisdom & Understanding
                </h3>
                <p className="text-muted-foreground">
                  We are proficient in all the disciplines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Faculty
            </h2>
            <p className="text-lg text-center text-muted-foreground leading-relaxed mb-12">
              Here are our passionate educators; committed to fostering academic excellence and spiritual growth in every student.
            </p>
          </div>
        </div>
      </section>

      {/* Teachers Grid Section */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <TeacherGrid teachers={teachers} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cccs-purple-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Join Our Community
            </h2>
            <p className="text-xl mb-8">
              Experience the difference of a Christ-centered education where your
              child can thrive spiritually, academically, and socially.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/admissions/apply" variant="secondary" size="lg">
                Apply Now
              </CTAButton>
              <CTAButton href="/contact" variant="outline" size="lg">
                Contact Us
              </CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
