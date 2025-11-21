import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { Calendar } from "lucide-react";
import { ApplicationJourney } from "./_components/application-journey/application-journey";
import { PhotoTicker } from "./_components/shared/photo-ticker";
import Image from "next/image";

export default function ApplyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* APPLY Title */}
            <h1 className="text-[50px] font-heading font-semibold text-center mb-12" style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}>
              APPLY
            </h1>

            {/* Hero Image - 800x450 (16:9 aspect ratio) */}
            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full aspect-video">
                <Image
                  src="/graphics/photos/apply_hero_files/8vnxRajhXjATDDqssVwHAp1kLxg.jpg"
                  alt="CCCS students working on laptops in classroom with Faith, Hope, Love sign"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 896px, 896px"
                />
              </div>
            </div>

            {/* Join Our Community */}
            <div className="bg-white rounded-full px-8 py-6 shadow-lg">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
                  Join Our Community
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Begin your journey with CCS by applying today! Partner with us in providing a Christ-centered education that nurtures faith, character, and academic excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Ticker */}
      <PhotoTicker />

      {/* Tour Section */}
      <section id="tour" className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="h-10 w-10 text-white" />
            </div>
            <SectionHeading centered>Schedule a Campus Tour</SectionHeading>
            <p className="text-lg text-muted-foreground mb-8">
              We&apos;d love to show you around! Experience our classrooms, meet our teachers,
              and see what makes CCCS Warriors special. Tours are available Monday-Friday
              during school hours.
            </p>
            <p className="text-lg mb-8">
              Call us at{" "}
              <a href="tel:5207312100" className="text-cccs-purple-accent hover:underline font-semibold">
                (520) 731-2100
              </a>{" "}
              to schedule your personalized campus tour.
            </p>
            <CTAButton href="tel:5207312100" variant="primary" size="lg">
              Call to Schedule Tour
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Application Journey */}
      <ApplicationJourney />
    </>
  );
}
