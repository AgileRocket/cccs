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
    <section
      className={cn("relative w-full overflow-hidden", className)}
      style={{
        background: 'radial-gradient(ellipse at center, #e8dff0 0%, #f5f0f8 40%, #ffffff 100%)'
      }}
    >
      {/* Background Video */}
      {backgroundVideo && (
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
            aria-label="Hero background video"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        </div>
      )}

      {/* Background Image */}
      {backgroundImage && !backgroundVideo && (
        <div
          className="absolute inset-0 z-0 bg-no-repeat"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center'
          }}
        />
      )}

      {/* Overlay - Horizontal white gradient + Radial white gradient on right + Linear gradient bottom to top */}
      {overlay && (backgroundVideo || backgroundImage) && (
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `
              linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 100%),
              radial-gradient(circle at right center, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 50%),
              linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.1) 100%)
            `
          }}
        />
      )}

      {/* Content */}
      <div
        className={cn(
          "relative z-20 w-full h-full",
          centered && "flex items-center justify-center text-center"
        )}
      >
        {children}
      </div>
    </section>
  );
}
