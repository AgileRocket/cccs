"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { journeySteps } from "./journey-data";
import { ApplicationDialog } from "./application-dialog";

export function JourneySteps() {
  const [activeStep, setActiveStep] = useState(1);

  // Handle URL hash to set initial step (e.g., #apply-steps?step=2)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("apply-steps")) {
      // Extract step parameter
      if (hash.includes("step=")) {
        const stepMatch = hash.match(/step=(\d+)/);
        if (stepMatch) {
          const step = parseInt(stepMatch[1], 10);
          if (step >= 1 && step <= journeySteps.length) {
            setActiveStep(step);
          }
        }
      }
      // Scroll to section after a brief delay for rendering
      setTimeout(() => {
        const element = document.getElementById("apply-steps");
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, []);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showApplicationDialog, setShowApplicationDialog] = useState(false);

  const currentStep = journeySteps.find((step) => step.number === activeStep) || journeySteps[0];

  const handleStepChange = (stepNumber: number) => {
    if (stepNumber === activeStep) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setActiveStep(stepNumber);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 300);
  };

  return (
    <section id="apply-steps" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-[40px] md:text-[48px] font-heading font-bold text-cccs-gray-dark mb-4">
              Let&apos;s get started.
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              We seek students who share our mission to Love God, Love People, and Love
              out Loud. Our enrollment process ensures CCHS is the right fit for your
              student, fostering growth in our discipleship-centered culture. Here&apos;s a quick
              look at how it works!
            </p>
          </div>

          {/* Desktop Layout: Image + Steps List */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
            {/* Left: Circular Image */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div
                className={`relative w-full h-full rounded-full overflow-hidden transition-all duration-500 ${
                  isTransitioning
                    ? 'scale-95 opacity-0 rotate-12'
                    : 'scale-100 opacity-100 rotate-0'
                }`}
                style={{
                  transformOrigin: 'center',
                  willChange: 'transform, opacity'
                }}
              >
                <Image
                  key={currentStep.number}
                  src={currentStep.imagePlaceholder}
                  alt={currentStep.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={activeStep <= 2}
                />
              </div>
            </div>

            {/* Right: Steps List */}
            <div className="space-y-0">
              {journeySteps.map((step, index) => {
                const isActive = activeStep === step.number;
                const isPast = activeStep > step.number;

                return (
                  <div
                    key={step.id}
                    className="border-l-4 transition-all duration-300"
                    style={{
                      transitionDelay: isActive ? `${index * 30}ms` : '0ms'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => !isTransitioning && handleStepChange(step.number)}
                      className={`w-full text-left py-6 px-6 transition-all duration-300 relative group cursor-pointer ${
                        isActive
                          ? "border-l-4 border-cccs-purple-accent bg-white shadow-lg"
                          : isPast
                          ? "border-l-4 border-cccs-purple-primary/30 hover:bg-gray-100"
                          : "border-l-4 border-cccs-purple-primary/30 hover:bg-gray-100"
                      } ${isTransitioning ? 'pointer-events-none' : ''}`}
                      aria-pressed={isActive}
                      aria-label={`Step ${step.number}: ${step.title}${isActive ? ' - Currently selected' : ' - Click to view details'}`}
                      disabled={isTransitioning}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`text-sm font-semibold mt-1 transition-all duration-300 ${
                            isActive
                              ? "text-cccs-purple-accent scale-110"
                              : isPast
                              ? "text-cccs-purple-primary/50"
                              : "text-gray-400"
                          }`}
                        >
                          {String(step.number).padStart(2, "0")}
                        </span>
                        <div className="flex-1">
                          <h3
                            className={`text-xl font-heading font-semibold mb-2 transition-all duration-300 ${
                              isActive
                                ? "text-cccs-purple-primary scale-105"
                                : "text-cccs-gray-dark"
                            }`}
                            style={{ transformOrigin: 'left center' }}
                          >
                            {step.title}
                          </h3>
                          {isActive && (
                            <div
                              className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-500"
                              style={{
                                animationDelay: '100ms',
                                animationFillMode: 'both'
                              }}
                            >
                              <p className="text-base text-gray-600 leading-relaxed">
                                {step.content.overview}
                              </p>
                              {step.content.actionText && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setShowApplicationDialog(true);
                                  }}
                                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-cccs-purple-primary hover:bg-cccs-purple-accent text-white h-9 px-4 py-2 btn-lift transform transition-all duration-300"
                                >
                                  {step.content.actionText}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Layout: Stacked */}
          <div className="lg:hidden space-y-8">
            {journeySteps.map((step, index) => (
              <div
                key={step.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                style={{
                  animation: 'journey-step-slide 0.5s ease-out',
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                {/* Image */}
                <div className="relative w-full aspect-square overflow-hidden">
                  <Image
                    src={step.imagePlaceholder}
                    alt={step.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                    sizes="100vw"
                  />
                </div>
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-sm font-semibold text-cccs-purple-accent">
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
                      onClick={() => setShowApplicationDialog(true)}
                      className="bg-cccs-purple-primary hover:bg-cccs-purple-accent text-white w-full btn-lift"
                    >
                      {step.content.actionText}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Application Dialog */}
      <ApplicationDialog
        open={showApplicationDialog}
        onOpenChange={setShowApplicationDialog}
      />
    </section>
  );
}
