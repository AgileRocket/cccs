import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  children: ReactNode;
  className?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  overlay?: boolean;
  centered?: boolean;
}

export function HeroSection({
  children,
  className,
  backgroundImage,
  backgroundVideo,
  overlay = true,
  centered = true,
}: HeroSectionProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      {/* Background Video */}
      {backgroundVideo && (
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        </div>
      )}

      {/* Background Image */}
      {backgroundImage && !backgroundVideo && (
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      {/* Overlay */}
      {overlay && (backgroundVideo || backgroundImage) && (
        <div className="absolute inset-0 z-10 bg-black/40" />
      )}

      {/* Content */}
      <div
        className={cn(
          "relative z-20",
          centered && "flex items-center justify-center text-center"
        )}
      >
        {children}
      </div>
    </section>
  );
}
