import { CTAButton } from "@/components/ui/cta-button";

interface SchoolHeroProps {
  title: string;
  subtitle: string;
  grades: string;
  videoSrc: string;
  posterSrc: string;
}

export function SchoolHero({
  title,
  subtitle,
  grades,
  videoSrc,
  posterSrc,
}: SchoolHeroProps) {
  return (
    <section className="relative h-[60vh] overflow-hidden -mt-28">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={posterSrc}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-4xl text-white">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
            {title}
          </h1>
          <p className="text-2xl md:text-3xl mb-6">{subtitle}</p>
          <p className="text-xl mb-8">{grades}</p>
          <CTAButton href="/admissions/apply#tour" variant="secondary" size="lg">
            Schedule a Tour
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
