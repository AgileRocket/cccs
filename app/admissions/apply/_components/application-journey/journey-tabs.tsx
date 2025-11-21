"use client";

import { useState } from "react";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { journeySteps } from "./journey-data";
import Link from "next/link";

export function JourneyTabs() {
  const [activeStep, setActiveStep] = useState("learn");

  return (
    <div className="w-full">
      <Tabs
        value={activeStep}
        onValueChange={setActiveStep}
        className="w-full"
      >
        {/* Tab Navigation */}
        <TabsList className="grid w-full grid-cols-6 h-auto gap-2 bg-transparent">
          {journeySteps.map((step) => (
            <TabsTrigger
              key={step.id}
              value={step.id}
              className="flex flex-col items-center gap-2 py-4 data-[state=active]:bg-cccs-purple-primary data-[state=active]:text-white transition-all duration-300"
            >
              <Badge
                variant={activeStep === step.id ? "default" : "outline"}
                className="text-sm font-bold"
              >
                {step.number}
              </Badge>
              <span className="text-sm font-medium hidden xl:inline">
                {step.title}
              </span>
              <span className="text-sm font-medium xl:hidden">
                {step.shortTitle}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Tab Content */}
        {journeySteps.map((step) => (
          <TabsContent
            key={step.id}
            value={step.id}
            className="mt-8 animate-in fade-in-50 slide-in-from-bottom-4 duration-300"
          >
            <Card className="border-2">
              <CardHeader className="space-y-4">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-3xl text-cccs-purple-primary mb-2">
                      {step.title}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {step.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Placeholder Image */}
                <div className="relative w-full h-64 bg-gradient-to-br from-cccs-purple-light to-cccs-purple-accent/20 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <step.icon className="h-16 w-16 text-cccs-purple-primary mx-auto mb-2 opacity-50" />
                      <p className="text-sm text-muted-foreground">
                        Image placeholder for Step {step.number}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <p className="text-lg leading-relaxed">
                    {step.content.overview}
                  </p>

                  <ul className="space-y-2">
                    {step.content.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-cccs-purple-accent rounded-full mt-2 flex-shrink-0" />
                        <span className="text-foreground/80">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to Action */}
                {step.content.actionText && (
                  <div className="pt-4">
                    <Button
                      asChild
                      size="lg"
                      className="btn-lift bg-cccs-purple-primary hover:bg-cccs-purple-accent"
                    >
                      <Link href={step.content.actionLink || "#"}>
                        {step.content.actionText}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
