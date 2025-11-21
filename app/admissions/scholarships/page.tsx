import { ArizonaEsa } from "./_components/arizona-esa";
import { IconTicker } from "./_components/icon-ticker";
import { ScholarshipInfo } from "./_components/scholarship-info";
import { ScholarshipProviders } from "./_components/scholarship-providers";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scholarships | Calvary Chapel Christian School",
  description: "Discover scholarship opportunities at CCCS. Learn about tuition assistance through the CCS Tuition Organization and Arizona's Corporate Tax Credit Scholarship Program.",
  openGraph: {
    title: "Scholarships at CCCS",
    description: "Financial assistance options for Christian education at Calvary Chapel Christian School in Tucson, Arizona",
    images: ["/graphics/photos/scholarships_files/1X4oyslBptp7OaPrCgVIoHR6cpc.jpeg"],
  },
};

export default function ScholarshipsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* SCHOLARSHIPS Title */}
            <h1 className="text-[50px] font-heading font-semibold text-center mb-12" style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}>
              SCHOLARSHIPS
            </h1>

            {/* Hero Image - 800x450 (16:9 aspect ratio) */}
            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full aspect-video">
                <Image
                  src="/graphics/photos/scholarships_files/1X4oyslBptp7OaPrCgVIoHR6cpc.jpeg"
                  alt="CCCS students in classroom learning environment"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 896px, 896px"
                />
              </div>
            </div>

            {/* Scholarships Made Simple */}
            <div className="bg-white rounded-full px-8 py-6 shadow-lg">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
                  Scholarships Made Simple
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  We believe every family should have access to Christ-centered education. Explore our scholarship options to make quality Christian education affordable for your family.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arizona ESA Section */}
      <ArizonaEsa />

      {/* Icon Ticker */}
      <IconTicker />

      {/* Scholarship Providers */}
      <ScholarshipProviders />

      {/* Scholarship Info */}
      <ScholarshipInfo />
    </>
  );
}
