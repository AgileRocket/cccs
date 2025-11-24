"use client";

import Link from "next/link";

export function BooksCTAButtons() {
  return (
    <div className="absolute inset-0 flex items-end justify-center pb-4 sm:pb-6 md:pb-8 z-10">
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-8 md:gap-12 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl px-8 sm:px-16 md:px-20 py-3 sm:py-3.5 md:py-4 border border-border/20">
        <Link
          href="/admissions/apply#apply-steps"
          className="text-base sm:text-lg lg:text-xl font-heading font-semibold text-cccs-purple-primary hover:text-cccs-purple-accent transition-colors uppercase tracking-wide"
        >
          TOUR
        </Link>
        <div className="hidden sm:block w-0.5 h-8 bg-cccs-purple-primary/60" />
        <Link
          href="/admissions/apply"
          className="text-base sm:text-lg lg:text-xl font-heading font-semibold text-cccs-purple-primary hover:text-cccs-purple-accent transition-colors uppercase tracking-wide"
        >
          APPLY
        </Link>
        <div className="hidden sm:block w-0.5 h-8 bg-cccs-purple-primary/60" />
        <Link
          href="/contact"
          className="text-base sm:text-lg lg:text-xl font-heading font-semibold text-cccs-purple-primary hover:text-cccs-purple-accent transition-colors uppercase tracking-wide"
        >
          CONTACT
        </Link>
      </div>
    </div>
  );
}
