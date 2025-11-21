"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

const providers = [
  {
    name: "ACSTO",
    fullName: "Arizona Christian School Tuition Organization",
    description: "The Arizona Christian School Tuition Organization gives students the opportunity to attend private Christian School. They do so by transforming tax credit donations into tuition scholarships which helps families afford a private Christian Education.",
    logo: "/graphics/photos/scholarships_files/zja61ycWQzshhhhau7dYqGsqEE.png",
    learnMoreLink: "https://www.acsto.org",
    donateLink: "https://donor.acsto.org/?utm_source=GeniusMonkey_VT",
  },
  {
    name: "School Choice Arizona",
    description: "School Choice Arizona's goal is to give parents educational choice by providing scholarships to children attending qualified private schools in Arizona.",
    logo: "/graphics/photos/scholarships_files/RUMEVO9koLBPtvdOGHLrT38q4k.png",
    learnMoreLink: "https://www.schoolchoicearizona.org",
    donateLink: "https://donor.schoolchoicearizona.org/",
  },
  {
    name: "Arizona Leadership Foundation",
    description: "The Arizona Leadership Foundation offers scholarships through Arizona's Corporate Income Tuition Tax Credit Scholarship Program and the Lexie's Law Corporate Income Tax Program. These programs are designed to help low-income families and families with disabled / displaced children.",
    logo: "/graphics/photos/scholarships_files/YmowrbImPUPhOT4FbyQIw8wYCs.png",
    learnMoreLink: "https://arizonaleader.org/",
    donateLink: null,
  },
];

export function ScholarshipProviders() {
  return (
    <section className="py-16 md:py-24 bg-gray-100 relative overflow-hidden">
      {/* Animated squares background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-12 h-12 bg-cccs-purple-primary/10 rounded-lg animate-[float1_18s_ease-in-out_infinite]" style={{ top: '8%', left: '3%' }} />
        <div className="absolute w-10 h-10 bg-cccs-purple-accent/10 rounded-lg animate-[float2_22s_ease-in-out_infinite_1s]" style={{ top: '15%', left: '15%' }} />
        <div className="absolute w-14 h-14 bg-cccs-purple-primary/8 rounded-lg animate-[float3_26s_ease-in-out_infinite_3s]" style={{ top: '65%', left: '8%' }} />
        <div className="absolute w-8 h-8 bg-cccs-purple-accent/12 rounded-lg animate-[float4_20s_ease-in-out_infinite_2s]" style={{ top: '82%', left: '12%' }} />
        <div className="absolute w-16 h-16 bg-cccs-purple-primary/10 rounded-lg animate-[float5_24s_ease-in-out_infinite_4s]" style={{ top: '25%', right: '5%' }} />
        <div className="absolute w-11 h-11 bg-cccs-purple-accent/10 rounded-lg animate-[float1_28s_ease-in-out_infinite_2.5s]" style={{ top: '50%', right: '12%' }} />
        <div className="absolute w-9 h-9 bg-cccs-purple-primary/12 rounded-lg animate-[float2_19s_ease-in-out_infinite_1.5s]" style={{ top: '78%', right: '18%' }} />
        <div className="absolute w-13 h-13 bg-cccs-purple-accent/8 rounded-lg animate-[float3_25s_ease-in-out_infinite_3.5s]" style={{ top: '35%', left: '45%' }} />
        <div className="absolute w-10 h-10 bg-cccs-purple-primary/10 rounded-lg animate-[float4_21s_ease-in-out_infinite_0.5s]" style={{ top: '58%', left: '55%' }} />
        <div className="absolute w-12 h-12 bg-cccs-purple-accent/10 rounded-lg animate-[float5_23s_ease-in-out_infinite_2.8s]" style={{ top: '10%', right: '25%' }} />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* 3x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Row 1: ACSTO - Logo left, Card right */}
            <div className="flex items-center justify-center p-8 md:p-12 min-h-[280px] relative">
              <Image
                src={providers[0].logo}
                alt={providers[0].fullName || providers[0].name}
                width={320}
                height={140}
                className="object-contain"
              />
            </div>
            <div className="bg-[#3E3E40] rounded-3xl md:rounded-none md:rounded-tr-3xl md:rounded-bl-3xl p-8 md:p-10 text-white min-h-[280px]">
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                {providers[0].name}
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                {providers[0].description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-[#8B5FA8] hover:bg-[#7a4f92] text-white rounded-md px-6"
                >
                  <a href={providers[0].learnMoreLink} target="_blank" rel="noopener noreferrer">
                    Learn More
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="bg-[#E5E5E5] border-0 text-gray-800 hover:bg-[#d5d5d5] rounded-md px-6"
                >
                  <a href={providers[0].donateLink!} target="_blank" rel="noopener noreferrer">
                    Donate
                  </a>
                </Button>
              </div>
            </div>

            {/* Row 2: School Choice Arizona - Card left, Logo right */}
            <div className="bg-[#3E3E40] rounded-3xl md:rounded-none md:rounded-tr-3xl md:rounded-bl-3xl p-8 md:p-10 text-white min-h-[280px] order-2 md:order-none">
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                {providers[1].name}
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                {providers[1].description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-[#8B5FA8] hover:bg-[#7a4f92] text-white rounded-md px-6"
                >
                  <a href={providers[1].learnMoreLink} target="_blank" rel="noopener noreferrer">
                    Learn More
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="bg-[#E5E5E5] border-0 text-gray-800 hover:bg-[#d5d5d5] rounded-md px-6"
                >
                  <a href={providers[1].donateLink!} target="_blank" rel="noopener noreferrer">
                    Donate
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center p-8 md:p-12 min-h-[280px] order-1 md:order-none relative">
              <Image
                src={providers[1].logo}
                alt={providers[1].name}
                width={320}
                height={140}
                className="object-contain"
              />
            </div>

            {/* Row 3: Arizona Leadership Foundation - Logo left, Card right */}
            <div className="flex items-center justify-center p-8 md:p-12 min-h-[280px] relative">
              <Image
                src={providers[2].logo}
                alt={providers[2].name}
                width={320}
                height={140}
                className="object-contain"
              />
            </div>
            <div className="bg-[#3E3E40] rounded-3xl md:rounded-none md:rounded-tl-3xl md:rounded-br-3xl p-8 md:p-10 text-white min-h-[280px]">
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                {providers[2].name}
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                {providers[2].description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-[#8B5FA8] hover:bg-[#7a4f92] text-white rounded-md px-6"
                >
                  <a href={providers[2].learnMoreLink} target="_blank" rel="noopener noreferrer">
                    Learn More
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
