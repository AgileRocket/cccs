"use client";

import { useEffect, useRef, useState } from "react";
import { Star, CircleCheck, Medal, Heart, Trophy, DollarSign } from "lucide-react";

const icons = [
  { Icon: Star, key: "star" },
  { Icon: CircleCheck, key: "check" },
  { Icon: Medal, key: "medal" },
  { Icon: Heart, key: "heart" },
  { Icon: Trophy, key: "trophy" },
  { Icon: DollarSign, key: "dollar" },
];

interface InfiniteIconTickerProps {
  backgroundColor?: string;
  speed?: number; // pixels per second
}

export function InfiniteIconTicker({ backgroundColor = "#FDF7FF", speed = 50 }: InfiniteIconTickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp: number | null = null;
    let singleSetWidth = 0;

    const animate = (timestamp: number) => {
      if (!lastTimestamp) {
        lastTimestamp = timestamp;
      }

      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      setOffset((prevOffset) => {
        const container = containerRef.current;
        if (!container) return prevOffset;

        // Measure the actual width of one set on first frame
        if (singleSetWidth === 0 && container.children.length > 0) {
          // The container has 4 sets of icons, so divide total width by 4
          singleSetWidth = container.scrollWidth / 4;
        }

        if (singleSetWidth === 0) return prevOffset;

        // Calculate new offset
        const newOffset = prevOffset + (speed * deltaTime) / 1000;

        // Reset smoothly when we've scrolled past one full set
        if (newOffset >= singleSetWidth) {
          return newOffset - singleSetWidth;
        }

        return newOffset;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [speed]);

  // Duplicate the icons array multiple times to ensure seamless loop
  // We need enough icons to fill more than 2x the viewport width
  const duplicatedIcons = [...icons, ...icons, ...icons, ...icons];

  return (
    <div className="relative w-full py-8">
      <div
        className="overflow-hidden"
        style={{
          maskImage: `linear-gradient(to right, transparent 0%, black 128px, black calc(100% - 128px), transparent 100%)`,
          WebkitMaskImage: `linear-gradient(to right, transparent 0%, black 128px, black calc(100% - 128px), transparent 100%)`,
        }}
      >
        <div
          ref={containerRef}
          className="flex gap-20 items-center"
          style={{
            transform: `translateX(-${offset}px)`,
            willChange: "transform",
          }}
        >
          {duplicatedIcons.map(({ Icon, key }, index) => (
            <Icon
              key={`${key}-${index}`}
              className="h-12 w-12 text-indigo-400 flex-shrink-0"
              strokeWidth={1.5}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
