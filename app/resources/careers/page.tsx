import Image from "next/image";
import type { Metadata } from "next";
import { GraduationCap, Briefcase, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Careers | Calvary Chapel Christian School",
  description: "Join the CCCS team. Explore career opportunities in Christian education and make a lasting impact in students' lives in Tucson, Arizona.",
  openGraph: {
    title: "Careers",
    description: "Join our mission to provide Christ-centered education at CCCS",
    images: ["/graphics/photos/careers.avif"],
  },
};

export default function CareersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-white pb-8 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Hero Image and Text */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Text */}
              <div className="space-y-4">
                <h1
                  className="text-[50px] font-heading font-semibold"
                  style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
                >
                  Careers
                </h1>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Thank you for considering a career in Christian Education! Here, you can learn about teacher qualifications, view current openings, follow application steps, and discover our vibrant staff culture.
                </p>
                <div className="flex items-center gap-2 text-lg font-medium text-foreground/80">
                  <span>GET STARTED HERE</span>
                  <span className="text-2xl">↘</span>
                </div>
              </div>

              {/* Image */}
              <div className="relative w-full">
                <Image
                  src="/graphics/photos/careers.avif"
                  alt="CCCS classroom"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                  style={{ boxShadow: 'none', filter: 'none' }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications and Available Positions Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Qualifications Card */}
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <GraduationCap className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold">
                    Qualifications
                  </h3>
                </div>

                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Personal Qualifications for Employment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Professional Qualification for Certification and Appointment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Spiritual Qualifications for Employment</span>
                  </li>
                </ul>
              </Card>

              {/* Available Positions Card */}
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Briefcase className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold">
                    Available Positions
                  </h3>
                </div>

                <div className="space-y-6 text-foreground/80">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 underline">
                      Immediate need for applicants
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <span>Lunch/After School Enrichment Support Staff</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2 underline">
                      Accepting applications
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <span>Substitute Teachers</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Section */}
            <div className="text-center bg-cccs-purple-light/50 rounded-3xl py-8 px-6">
              <p className="text-lg text-foreground/80 mb-2">
                Questions? Feel free to call our office!
              </p>
              <a
                href="tel:5207312100"
                className="text-3xl font-heading font-semibold text-cccs-purple-accent hover:underline"
              >
                (520) 731-2100
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <FileText className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-heading font-semibold">
                  Applications
                </h3>
              </div>

              <div className="mb-8 text-foreground/80">
                <p className="leading-relaxed">
                  If you are interested in a teaching or staff position at CCCS, please download and print the application files provided below. Applications should be neatly handwritten and can be dropped off at the front desk of the school office. All of the documents listed below must be completed prior to submitting the application.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Teacher Application */}
                <div>
                  <h4 className="font-heading font-semibold text-xl mb-4 underline">
                    Teacher Application
                  </h4>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Official Faculty Application with Checklist
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Declaration of Moral Integrity Form
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Reference Release Form
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Consent and Waiver Forms
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        National Child Protection Act
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Christian Teacher Job Description Information
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Your Rights Under the Family and Medical Leave Act of 1993
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Office / Support Staff Application */}
                <div>
                  <h4 className="font-heading font-semibold text-xl mb-4 underline">
                    Office / Support Staff Application
                  </h4>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Office / Support Staff Application
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Declaration of Moral Integrity Form
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Reference Release Form
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Consent and Waiver Forms
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        National Child Protection Act Application and Notice
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cccs-purple-primary mt-1">•</span>
                      <a href="#" className="text-cccs-purple-accent hover:underline">
                        Your Rights Under the Family and Medical Leave Act of 1993
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
