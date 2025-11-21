import { ApplicationJourney } from "./_components/application-journey/application-journey";
import { PhotoTicker } from "./_components/shared/photo-ticker";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply to CCCS | Calvary Chapel Christian School",
  description: "Begin your journey with CCS by applying today! Partner with us in providing a Christ-centered education that nurtures faith, character, and academic excellence.",
  openGraph: {
    title: "Apply to CCCS",
    description: "Start your application to Calvary Chapel Christian School - K-12 Christian education in Tucson, Arizona",
    images: ["/graphics/photos/apply_hero_files/8vnxRajhXjATDDqssVwHAp1kLxg.jpg"],
  },
};

export default function ApplyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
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

      {/* Application Journey */}
      <ApplicationJourney />
    </>
  );
}
