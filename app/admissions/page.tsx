import { Metadata } from "next";
import Image from "next/image";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { ClipboardList, Calendar, DollarSign, Heart, FileText, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Join the CCCS Warriors family. Learn about our admissions process, tuition, financial aid, and how to apply.",
};

export default function AdmissionsPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/admissions/Apply/calvary-155.jpg"
        className="h-[60vh]"
      >
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-white">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Admissions
            </h1>
            <p className="text-2xl md:text-3xl mb-6">
              Join the Warriors Family
            </p>
            <p className="text-xl mb-8">
              We&apos;re excited to partner with you in your child&apos;s education journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton href="/admissions/apply#tour" variant="secondary" size="lg">
                Schedule a Tour
              </CTAButton>
              <CTAButton href="/admissions/apply" variant="outline" size="lg">
                Apply Now
              </CTAButton>
            </div>
          </div>
        </div>
      </HeroSection>

      {/* Admissions Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading centered subtitle="Four simple steps to join our community">
            Admissions Process
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-heading font-bold text-cccs-purple-accent mb-2">1</div>
              <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                Schedule a Tour
              </h3>
              <p className="text-muted-foreground">
                Visit our campus, meet our staff, and see our classrooms in action
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardList className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-heading font-bold text-cccs-purple-accent mb-2">2</div>
              <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                Submit Application
              </h3>
              <p className="text-muted-foreground">
                Complete our online application form with student and family information
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-heading font-bold text-cccs-purple-accent mb-2">3</div>
              <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                Family Interview
              </h3>
              <p className="text-muted-foreground">
                Meet with our admissions team to discuss your family&apos;s goals and our program
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-heading font-bold text-cccs-purple-accent mb-2">4</div>
              <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                Welcome to CCCS
              </h3>
              <p className="text-muted-foreground">
                Complete enrollment paperwork and prepare for an amazing school year
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition & Financial Aid */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered>Tuition & Financial Aid</SectionHeading>
          <div className="max-w-5xl mx-auto mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                  <DollarSign className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-4">
                  Affordable Tuition
                </h3>
                <p className="text-lg text-muted-foreground mb-4">
                  We believe Christian education should be accessible to all families.
                  Our tuition rates are competitive and we offer flexible payment plans.
                </p>
                <p className="text-muted-foreground">
                  Contact our office at <a href="tel:5207312100" className="text-cccs-purple-accent hover:underline">(520) 731-2100</a> for
                  current tuition rates and payment options.
                </p>
              </div>

              <div className="bg-white rounded-lg p-8 shadow-lg">
                <div className="w-14 h-14 bg-cccs-purple-primary rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-4">
                  Financial Aid
                </h3>
                <p className="text-lg text-muted-foreground mb-4">
                  Don&apos;t let finances prevent you from experiencing CCCS. We partner with
                  several organizations to provide tuition assistance.
                </p>
                <CTAButton href="#scholarships" variant="primary" size="md">
                  Learn About Scholarships
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Programs */}
      <section id="scholarships" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading centered>Scholarship Opportunities</SectionHeading>
          <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
            Arizona offers several scholarship programs to help families afford private Christian
            education. We work with these organizations to maximize your financial aid options.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div className="bg-cccs-purple-light rounded-lg p-6 flex flex-col items-center text-center">
              <div className="relative w-full h-24 mb-4">
                <Image
                  src="/admissions/Scholarship/ESA_logo.png"
                  alt="Arizona ESA - Empowerment Scholarship Account"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                ESA Program
              </h3>
              <p className="text-sm text-muted-foreground">
                Empowerment Scholarship Account for Arizona students
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6 flex flex-col items-center text-center">
              <div className="relative w-full h-24 mb-4">
                <Image
                  src="/admissions/Scholarship/ACSTO_Logo_Retina.png"
                  alt="ACSTO - Arizona Christian School Tuition Organization"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                ACSTO
              </h3>
              <p className="text-sm text-muted-foreground">
                Arizona Christian School Tuition Organization
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6 flex flex-col items-center text-center">
              <div className="relative w-full h-24 mb-4">
                <Image
                  src="/admissions/Scholarship/SCA-Logo.png"
                  alt="SCA - School Choice Arizona"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                School Choice AZ
              </h3>
              <p className="text-sm text-muted-foreground">
                Tuition scholarships for Arizona families
              </p>
            </div>

            <div className="bg-cccs-purple-light rounded-lg p-6 flex flex-col items-center text-center">
              <div className="relative w-full h-24 mb-4">
                <Image
                  src="/admissions/Scholarship/ArizonaLeadershipFoundation.png"
                  alt="Arizona Leadership Foundation"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-heading font-bold text-cccs-purple-primary mb-2">
                AZ Leadership
              </h3>
              <p className="text-sm text-muted-foreground">
                Arizona Leadership Foundation scholarships
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Need help navigating scholarship options? Our admissions team is here to guide you.
            </p>
            <CTAButton href="/contact" variant="primary" size="lg">
              Contact Admissions
            </CTAButton>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cccs-purple-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8">
              Take the next step in your child&apos;s educational journey. We can&apos;t wait
              to meet your family!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/admissions/apply#tour" variant="secondary" size="lg">
                Schedule a Tour
              </CTAButton>
              <CTAButton href="/admissions/apply" variant="outline" size="lg">
                Apply Now
              </CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
