"use client";

import { PhotoTickerRow } from "./photo-ticker-row";
import { cn } from "@/lib/utils";

interface PhotoTickerContainerProps {
  imageSets: string[][]; // Array of image arrays, one per row
  speed?: number;
  height?: string;
  className?: string;
}

export function PhotoTickerContainer({
  imageSets,
  speed = 30,
  height = "h-64 md:h-80",
  className,
}: PhotoTickerContainerProps) {
  return (
    <div className={cn("w-full space-y-6 py-12 overflow-hidden", className)}>
      {imageSets.map((images, index) => (
        <PhotoTickerRow
          key={`ticker-row-${index}`}
          images={images}
          direction={index % 2 === 0 ? "right" : "left"} // Alternate directions
          speed={speed}
          height={height}
        />
      ))}
    </div>
  );
}
