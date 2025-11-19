import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Elementary Spiritual Life",
  description: "Spiritual life programs at CCCS Elementary School",
};

export default function SpiritualLifePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            href="/schools/elementary"
            className="inline-flex items-center gap-2 text-cccs-purple-primary hover:text-cccs-purple-accent font-semibold transition-colors mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Elementary School
          </Link>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-cccs-purple-primary mb-8">
            Spiritual Life
          </h1>

          {/* Content Placeholder */}
          <div className="bg-gray-50 rounded-lg p-8 shadow-lg">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Content coming soon...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
