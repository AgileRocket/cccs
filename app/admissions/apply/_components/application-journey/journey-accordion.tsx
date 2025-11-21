"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { journeySteps } from "./journey-data";
import Link from "next/link";

export function JourneyAccordion() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="learn"
      className="w-full space-y-4"
    >
      {journeySteps.map((step) => (
        <AccordionItem
          key={step.id}
          value={step.id}
          className="border-2 rounded-lg overflow-hidden"
        >
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-cccs-purple-light/50 transition-colors">
            <div className="flex items-center gap-4 text-left">
              <Badge className="bg-cccs-purple-primary text-white text-base font-bold flex-shrink-0">
                {step.number}
              </Badge>
              <div className="flex-1">
                <h3 className="font-heading font-bold text-lg text-cccs-purple-primary">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          </AccordionTrigger>

          <AccordionContent className="px-6 pb-6">
            <div className="space-y-6 pt-4">
              {/* Icon */}
              <div className="w-16 h-16 bg-cccs-purple-primary rounded-full flex items-center justify-center">
                <step.icon className="h-8 w-8 text-white" />
              </div>

              {/* Placeholder Image */}
              <div className="relative w-full h-48 bg-gradient-to-br from-cccs-purple-light to-cccs-purple-accent/20 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <step.icon className="h-12 w-12 text-cccs-purple-primary mx-auto mb-2 opacity-50" />
                    <p className="text-xs text-muted-foreground">
                      Image placeholder
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <p className="text-base leading-relaxed">
                  {step.content.overview}
                </p>

                <ul className="space-y-2">
                  {step.content.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-cccs-purple-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-foreground/80">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action */}
              {step.content.actionText && (
                <div className="pt-2">
                  <Button
                    asChild
                    className="btn-lift w-full bg-cccs-purple-primary hover:bg-cccs-purple-accent"
                  >
                    <Link href={step.content.actionLink || "#"}>
                      {step.content.actionText}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
