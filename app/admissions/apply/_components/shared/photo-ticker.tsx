"use client";

import Image from "next/image";

const tickerImages = [
  "/admissions/Apply/ticker/calvary-001.jpg",
  "/admissions/Apply/ticker/calvary-005.jpg",
  "/admissions/Apply/ticker/calvary-009.jpg",
  "/admissions/Apply/ticker/calvary-012.jpg",
  "/admissions/Apply/ticker/calvary-014.jpg",
  "/admissions/Apply/ticker/calvary-018.jpg",
  "/admissions/Apply/ticker/calvary-024.jpg",
  "/admissions/Apply/ticker/calvary-031.jpg",
  "/admissions/Apply/ticker/calvary-038.jpg",
  "/admissions/Apply/ticker/calvary-047.jpg",
  "/admissions/Apply/ticker/calvary-055.jpg",
  "/admissions/Apply/ticker/calvary-063.jpg",
  "/admissions/Apply/ticker/calvary-073.jpg",
  "/admissions/Apply/ticker/calvary-075.jpg",
  "/admissions/Apply/ticker/calvary-089.jpg",
  "/admissions/Apply/ticker/calvary-101.jpg",
  "/admissions/Apply/ticker/calvary-104.jpg",
  "/admissions/Apply/ticker/calvary-115.jpg",
  "/admissions/Apply/ticker/calvary-118.jpg",
  "/admissions/Apply/ticker/calvary-150.jpg",
  "/admissions/Apply/ticker/calvary-152.jpg",
  "/admissions/Apply/ticker/calvary-153.jpg",
  "/admissions/Apply/ticker/calvary-162.jpg",
  "/admissions/Apply/ticker/calvary-181.jpg",
];

export function PhotoTicker() {
  return (
    <div className="w-full overflow-hidden py-8 bg-cccs-purple-light">
      <div className="photo-ticker-mask">
        <div className="flex gap-4 animate-scroll-right" style={{ animationDuration: "60s" }}>
          {/* First set of images */}
          {tickerImages.map((src, index) => (
            <div
              key={`first-${index}`}
              className="relative h-48 w-72 flex-shrink-0 rounded-lg overflow-hidden"
            >
              <Image
                src={src}
                alt={`CCCS student activity ${index + 1}`}
                fill
                className="object-cover"
                sizes="288px"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {tickerImages.map((src, index) => (
            <div
              key={`second-${index}`}
              className="relative h-48 w-72 flex-shrink-0 rounded-lg overflow-hidden"
            >
              <Image
                src={src}
                alt={`CCCS student activity ${index + 1}`}
                fill
                className="object-cover"
                sizes="288px"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
