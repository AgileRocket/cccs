"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface PhotoTickerRowProps {
  images: string[];
  direction?: "left" | "right";
  speed?: number; // seconds for full loop
  height?: string; // Tailwind class like 'h-64' or 'h-80'
  className?: string;
}

export function PhotoTickerRow({
  images,
  direction = "right",
  speed = 30,
  height = "h-80",
  className,
}: PhotoTickerRowProps) {
  // Duplicate the images array to create seamless infinite loop
  const duplicatedImages = [...images, ...images];

  return (
    <div
      className={cn(
        "relative overflow-hidden w-full photo-ticker-mask",
        height,
        className
      )}
    >
      <div
        className={cn(
          "flex gap-4 absolute",
          direction === "right" ? "animate-scroll-right" : "animate-scroll-left"
        )}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {duplicatedImages.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className={cn(
              "relative flex-shrink-0 rounded-lg overflow-hidden shadow-lg",
              "w-[300px] md:w-[400px]", // Responsive width
              height
            )}
          >
            <Image
              src={image}
              alt={`School photo ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 300px, 400px"
              loading={index < 2 ? "eager" : "lazy"} // Prioritize first few images
              priority={index < 2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
