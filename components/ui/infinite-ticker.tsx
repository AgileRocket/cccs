"use client";

import { useEffect, useRef, useState } from "react";
import { EventCard } from "./event-card";

interface Event {
  title: string;
  description: string;
  image: string;
}

interface InfiniteTickerProps {
  events: Event[];
  speed?: number; // pixels per second
}

export function InfiniteTicker({ events, speed = 50 }: InfiniteTickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp: number | null = null;

    const animate = (timestamp: number) => {
      if (!lastTimestamp) {
        lastTimestamp = timestamp;
      }

      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      setOffset((prevOffset) => {
        const container = containerRef.current;
        if (!container) return prevOffset;

        // Calculate new offset
        const newOffset = prevOffset + (speed * deltaTime) / 1000;

        // Get the width of a single set of cards
        // Each card is 320px wide + 32px margin (16px on each side) = 352px
        const cardWidth = 352;
        const singleSetWidth = events.length * cardWidth;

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
  }, [events.length, speed]);

  // Duplicate the events array to create seamless loop
  const duplicatedEvents = [...events, ...events];

  return (
    <div className="relative w-full py-4">
      <div
        className="overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 200px, black calc(100% - 200px), transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 200px, black calc(100% - 200px), transparent 100%)",
        }}
      >
        <div
          ref={containerRef}
          className="flex pb-4"
          style={{
            transform: `translateX(-${offset}px)`,
            willChange: "transform",
          }}
        >
          {duplicatedEvents.map((event, index) => (
            <EventCard
              key={`${event.title}-${index}`}
              title={event.title}
              description={event.description}
              image={event.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
