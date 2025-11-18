"use client";

import { PhotoTickerRow } from "@/components/ui/photo-ticker-row";

interface PhotoTickerSectionProps {
  imageSets: string[][];
  speed?: number;
  direction?: "left" | "right";
}

export function PhotoTickerSection({
  imageSets,
  speed = 30,
  direction = "right",
}: PhotoTickerSectionProps) {
  return (
    <section className="w-full bg-white py-12">
      <div className="w-full overflow-hidden">
        {imageSets.map((images, index) => (
          <PhotoTickerRow
            key={`ticker-row-${index}`}
            images={images}
            direction={direction}
            speed={speed}
            height="h-48 md:h-56"
          />
        ))}
      </div>
    </section>
  );
}
