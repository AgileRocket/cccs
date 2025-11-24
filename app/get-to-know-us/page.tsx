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
      <section
        className="relative w-full py-16 px-4"
        style={{
          background: 'radial-gradient(ellipse at center, #d0bfdd 0%, #e0d5ea 40%, #f0ebf5 100%)'
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div className="relative rounded-2xl overflow-hidden" style={{ height: '500px' }}>
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: 'url(/graphics/photos/get_to_know_us/calvary-131.jpg)',
              }}
            />

            {/* Text Overlay */}
            <div className="relative h-full flex items-center justify-center z-10">
              <div className="text-center text-white px-4">
                <p
                  className="text-xl md:text-2xl font-accent mb-4 tracking-wider"
                  style={{ textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 0, 0, 0.6)' }}
                >
                  love god • love people • love out loud
                </p>
                <h1
                  className="text-5xl md:text-6xl font-heading font-bold"
                  style={{ textShadow: '3px 3px 10px rgba(0, 0, 0, 0.9), 0 0 25px rgba(0, 0, 0, 0.7)' }}
                >
                  Get to Know Us
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Our Vision</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Because Jesus is real, we are a family of faith, fully engaged, allowing the Spirit to transform our students through learning that is Godly, relational, and reproducible.
            </p>
          </div>
        </div>
      </section>

      {/* School Culture Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-2" style={{ color: '#4361ee' }}>
                Love God, Love People, Love Out Loud
              </h2>
              <p className="text-xl font-heading" style={{ color: '#4361ee' }}>School Culture</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <Book className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Word and Worship</h3>
                <p className="text-gray-700">We trust in the Biblical God.</p>
              </div>
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <HandHeart className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Worship</h3>
                <p className="text-gray-700">We are empowered by and dependent on the Holy Spirit.</p>
              </div>
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <Users className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Community & Unity</h3>
                <p className="text-gray-700">We partner with parents.</p>
              </div>
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <Handshake className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Philosophy & Community</h3>
                <p className="text-gray-700">We are all in, all the time, especially for each other.</p>
              </div>
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <Heart className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Ethics & Sacrifice</h3>
                <p className="text-gray-700">We always give love, even when it hurts.</p>
              </div>
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <Sprout className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Grace & Formation</h3>
                <p className="text-gray-700">We are all in a process.</p>
              </div>
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <MessageCircle className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Communication & Grace</h3>
                <p className="text-gray-700">We keep clear relationships.</p>
              </div>
              <div className="rounded-3xl p-8 shadow-sm" style={{ backgroundColor: '#f5f3f7' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#43274A' }}>
                  <Lightbulb className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Wisdom & Understanding</h3>
                <p className="text-gray-700">We are proficient in all the disciplines.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Faculty</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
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
    </>
  );
}
