"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { journeySteps } from "./journey-data";

export function JourneySteps() {
  const [activeStep, setActiveStep] = useState(1);

  const currentStep = journeySteps.find((step) => step.number === activeStep) || journeySteps[0];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-[40px] md:text-[48px] font-heading font-bold text-cccs-gray-dark mb-4">
              Let's get started.
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              We seek students who share our mission to Love God, Love People, and Love
              out Loud. Our enrollment process ensures CCHS is the right fit for your
              student, fostering growth in our discipleship-centered culture. Here's a quick
              look at how it works!
            </p>
          </div>

          {/* Desktop Layout: Image + Steps List */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
            {/* Left: Circular Image */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={currentStep.imagePlaceholder}
                  alt={currentStep.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Right: Steps List */}
            <div className="space-y-0">
              {journeySteps.map((step) => (
                <div key={step.id} className="border-l-4 transition-all">
                  <button
                    onClick={() => setActiveStep(step.number)}
                    className={`w-full text-left py-6 px-6 transition-all ${
                      activeStep === step.number
                        ? "border-l-4 border-cccs-purple-accent bg-white"
                        : "border-l-4 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-sm font-semibold text-gray-400 mt-1">
                        {String(step.number).padStart(2, "0")}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-xl font-heading font-semibold text-cccs-gray-dark mb-2">
                          {step.title}
                        </h3>
                        {activeStep === step.number && (
                          <div className="space-y-4">
                            <p className="text-base text-gray-600 leading-relaxed">
                              {step.content.overview}
                            </p>
                            {step.content.actionText && (
                              <Button
                                asChild
                                className="bg-cccs-purple-primary hover:bg-cccs-purple-accent text-white"
                              >
                                <a href={step.content.actionLink || "#"}>
                                  {step.content.actionText}
                                </a>
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Layout: Stacked */}
          <div className="lg:hidden space-y-8">
            {journeySteps.map((step) => (
              <div key={step.id} className="bg-white rounded-lg overflow-hidden shadow-lg">
                {/* Image */}
                <div className="relative w-full aspect-square">
                  <Image
                    src={step.imagePlaceholder}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-sm font-semibold text-gray-400">
                      {String(step.number).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl font-heading font-semibold text-cccs-gray-dark">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-base text-gray-600 leading-relaxed mb-4">
                    {step.content.overview}
                  </p>
                  {step.content.actionText && (
                    <Button
                      asChild
                      className="bg-cccs-purple-primary hover:bg-cccs-purple-accent text-white w-full"
                    >
                      <a href={step.content.actionLink || "#"}>
                        {step.content.actionText}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
