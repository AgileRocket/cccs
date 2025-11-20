import { Metadata } from "next";
import Link from "next/link";
import { Blocks, Layers, Lightbulb } from "lucide-react";
import { CurriculumCard } from "@/components/curriculum-card";
import { jrHighCurriculum } from "@/lib/curriculum-data";

export const metadata: Metadata = {
  title: "Junior High Academics",
  description: "Academic programs at CCCS Junior High",
};

export default function AcademicsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Back Link */}
          <Link
            href="/schools/jr-high"
            className="inline-flex items-center gap-2 text-cccs-purple-primary hover:text-cccs-purple-accent font-semibold transition-colors mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Junior High
          </Link>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4 text-center">
            Methodology & Curriculum
          </h1>

          {/* Subtitle */}
          <p className="text-center text-gray-600 mb-16 text-sm uppercase tracking-wide">
            CCS CURRICULUM FEATURES A TRADITIONAL, WELL-BALANCED CORE OF ESSENTIAL SUBJECTS
          </p>

          {/* Philosophy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {/* Building */}
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Blocks className="h-8 w-8 text-indigo-600" />
                <h3 className="text-xl font-heading font-bold text-gray-900">Building</h3>
              </div>
              <p className="text-gray-700 font-semibold mb-3">Building Blocks of Proverbs</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-1">✦</span>
                  <span>Knowledge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-1">✦</span>
                  <span>Understanding</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-1">✦</span>
                  <span>Wisdom</span>
                </li>
              </ul>
            </div>

            {/* Stacking */}
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Layers className="h-8 w-8 text-indigo-600" />
                <h3 className="text-xl font-heading font-bold text-gray-900">Stacking</h3>
              </div>
              <p className="text-gray-700 mt-7">
                All subjects are presented cumulatively, with each lesson building upon previously acquired knowledge and understanding.
              </p>
            </div>

            {/* Thinking */}
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="h-8 w-8 text-indigo-600" />
                <h3 className="text-xl font-heading font-bold text-gray-900">Thinking</h3>
              </div>
              <p className="text-gray-700 mt-7">
                Critical thinking, application, and analysis are stressed during the Junior High school years.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum Overview Section with Full-Width Background */}
      <div className="bg-cccs-purple-light py-16 mb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Curriculum Overview Title */}
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-8 text-center">
              CURRICULUM OVERVIEW - JUNIOR HIGH
            </h2>

            {/* Curriculum Cards Grid */}
            <div className="flex flex-wrap justify-center gap-6">
              {jrHighCurriculum.map((item) => (
                <div key={item.id} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm">
                  <CurriculumCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Bottom Content */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-md border border-gray-200">
              <p className="text-gray-700 text-center leading-relaxed">
                CCS is dedicated to the spiritual, academic, physical, and social development of the children it serves. We aim to create a learning environment that is challenging, supportive, and dedicated to foster heart, soul, and mind (Matthew 22:37) growth within each individual.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
