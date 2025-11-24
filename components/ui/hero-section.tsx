import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  children: ReactNode;
  className?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  overlay?: boolean;
  centered?: boolean;
  fixed?: boolean;
}

export function HeroSection({
  children,
  className,
  backgroundImage,
  backgroundVideo,
  overlay = true,
  centered = true,
  fixed = false,
}: HeroSectionProps) {
  return (
    <section
      className={cn(
        fixed ? "fixed top-0 left-0" : "relative",
        "w-full overflow-hidden",
        className
      )}
      style={
        backgroundImage && !backgroundVideo
          ? { background: 'radial-gradient(ellipse at center, #d0bfdd 0%, #e0d5ea 40%, #f0ebf5 100%)' }
          : undefined
      }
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
            backgroundPosition: 'center',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, black 0%, black 100%)',
            WebkitMaskComposite: 'source-in',
            maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, black 0%, black 100%)',
            maskComposite: 'intersect'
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
