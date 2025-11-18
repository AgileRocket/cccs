"use client";

import { PhotoTickerContainer } from "@/components/ui/photo-ticker-container";

interface PhotoTickerSectionProps {
  imageSets: string[][];
  speed?: number;
}

export function PhotoTickerSection({
  imageSets,
  speed = 30,
}: PhotoTickerSectionProps) {
  return (
    <section className="w-full bg-white">
      <PhotoTickerContainer
        imageSets={imageSets}
        speed={speed}
        height="h-64 md:h-80"
      />
    </section>
  );
}
