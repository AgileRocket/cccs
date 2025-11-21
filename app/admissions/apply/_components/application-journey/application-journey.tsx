"use client";

import { JourneyTabs } from "./journey-tabs";
import { JourneyAccordion } from "./journey-accordion";
import { SectionHeading } from "@/components/ui/section-heading";

export function ApplicationJourney() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <SectionHeading centered>Your Application Journey</SectionHeading>
            <p className="text-lg text-muted-foreground mt-4">
              Follow these 6 simple steps to join the CCCS Warriors family
            </p>
          </div>

          {/* Responsive rendering */}
          <div className="hidden md:block">
            <JourneyTabs />
          </div>
          <div className="block md:hidden">
            <JourneyAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
