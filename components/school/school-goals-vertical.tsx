"use client";

import { useEffect, useRef, useState } from "react";

interface Goal {
  text: string;
}

interface SchoolGoalsVerticalProps {
  goals: Goal[];
  photos: string[];
  speed?: number; // pixels per second
}

export function SchoolGoalsVertical({ goals, photos, speed = 30 }: SchoolGoalsVerticalProps) {
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);
  const [leftOffset, setLeftOffset] = useState(0);
  const [rightOffset, setRightOffset] = useState(0);
  const [initialRightOffset, setInitialRightOffset] = useState<number | null>(null);

  useEffect(() => {
    // Set initial offset for right column to create stagger effect
    if (initialRightOffset === null && rightColumnRef.current) {
      const singleSetHeight = rightColumnRef.current.scrollHeight / 2;
      setInitialRightOffset(singleSetHeight / 2); // Start halfway through
      setRightOffset(singleSetHeight / 2);
    }
  }, [initialRightOffset]);

  useEffect(() => {
    if (initialRightOffset === null) return;

    let animationFrameId: number;
    let lastTimestamp: number | null = null;

    const animate = (timestamp: number) => {
      if (!lastTimestamp) {
        lastTimestamp = timestamp;
      }

      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      // Update left column (scrolling down)
      setLeftOffset((prevOffset) => {
        const container = leftColumnRef.current;
        if (!container) return prevOffset;

        const newOffset = prevOffset + (speed * deltaTime) / 1000;
        const singleSetHeight = container.scrollHeight / 2;

        if (newOffset >= singleSetHeight) {
          return newOffset - singleSetHeight;
        }

        return newOffset;
      });

      // Update right column (scrolling up - opposite direction)
      setRightOffset((prevOffset) => {
        const container = rightColumnRef.current;
        if (!container) return prevOffset;

        const newOffset = prevOffset - (speed * deltaTime) / 1000;
        const singleSetHeight = container.scrollHeight / 2;

        // When scrolling up, we need to reset when we go too far negative
        if (newOffset <= 0) {
          return newOffset + singleSetHeight;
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
  }, [speed, initialRightOffset]);

  const leftPhotos = photos.slice(0, Math.ceil(photos.length / 2));
  const rightPhotos = photos.slice(Math.ceil(photos.length / 2));

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
            {/* Left Photo Column - Scrolling Down */}
            <div
              className="hidden md:flex md:w-1/4 flex-col gap-4 overflow-hidden"
              style={{
                height: '850px',
                maskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)',
              }}
            >
              <div
                ref={leftColumnRef}
                className="flex flex-col gap-4"
                style={{
                  transform: `translateY(-${leftOffset}px)`,
                  willChange: "transform",
                }}
              >
                {/* Duplicate photos for seamless loop */}
                {[...leftPhotos, ...leftPhotos].map((photo, index) => (
                  <div key={`left-${index}`} className="relative aspect-square rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={photo}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Center Goals Column */}
            <div className="w-full md:w-2/4 flex flex-col items-center justify-center min-h-[850px]">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-cccs-purple-primary mb-4 text-center">
                GOALS
              </h2>
              <p className="text-lg md:text-xl text-gray-700 mb-8 text-center">
                We want our students to flourish.
                <br />
                Here&apos;s how.
              </p>

              <div className="w-full border-t-2 border-gray-200 pt-8">
                <div className="flex flex-col gap-4 items-center">
                  {goals.map((goal, index) => (
                    <div
                      key={index}
                      className="text-center py-3 hover:bg-cccs-purple-light rounded-lg transition-colors w-full max-w-md"
                    >
                      <h3 className="text-lg md:text-xl font-heading font-semibold text-gray-900">
                        {goal.text}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Photo Column - Scrolling Up */}
            <div
              className="hidden md:flex md:w-1/4 flex-col gap-4 overflow-hidden"
              style={{
                height: '850px',
                maskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)',
              }}
            >
              <div
                ref={rightColumnRef}
                className="flex flex-col gap-4"
                style={{
                  transform: `translateY(-${rightOffset}px)`,
                  willChange: "transform",
                }}
              >
                {/* Duplicate photos for seamless loop */}
                {[...rightPhotos, ...rightPhotos].map((photo, index) => (
                  <div key={`right-${index}`} className="relative aspect-square rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={photo}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
