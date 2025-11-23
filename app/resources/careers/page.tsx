import Image from "next/image";
import type { Metadata } from "next";
import { Briefcase, Heart, Users, Mail, CheckCircle, Phone } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Careers | Calvary Chapel Christian School",
  description: "Join the CCCS team. Explore career opportunities in Christian education and make a lasting impact in students' lives in Tucson, Arizona.",
  openGraph: {
    title: "Careers",
    description: "Join our mission to provide Christ-centered education at CCCS",
    images: ["/graphics/photos/careers.avif"],
  },
};

interface JobListing {
  title: string;
  department: string;
  type: "Full-time" | "Part-time" | "Substitute";
  description: string;
  requirements?: string[];
}

// Placeholder - to be updated by HR
const currentOpenings: JobListing[] = [];

export default function CareersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1
              className="text-[50px] font-heading font-semibold text-center mb-12"
              style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
            >
              CAREERS
            </h1>

            {/* Hero Image */}
            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full aspect-video">
                <Image
                  src="/graphics/photos/careers.avif"
                  alt="CCCS faculty and staff"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 896px, 896px"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="bg-white rounded-full px-8 py-6 shadow-lg">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
                  Join Our Team
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Make a lasting impact by investing in the next generation through Christ-centered education.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work at CCCS Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Why Work at CCCS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Faith-Based Mission */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <Heart className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Faith-Based Mission
                </h3>
                <p className="text-muted-foreground">
                  Work in an environment where faith and learning go hand-in-hand, nurturing both academic and spiritual growth.
                </p>
              </Card>

              {/* Supportive Community */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <Users className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Supportive Community
                </h3>
                <p className="text-muted-foreground">
                  Join a close-knit team of dedicated educators and staff who support and encourage one another.
                </p>
              </Card>

              {/* Professional Growth */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <CheckCircle className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Professional Growth
                </h3>
                <p className="text-muted-foreground">
                  Opportunities for professional development and continuing education to enhance your teaching skills.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Current Openings Section */}
      <section className="py-20 bg-cccs-purple-light/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Current Openings
            </h2>
            {currentOpenings.length > 0 ? (
              <div className="grid gap-6">
                {currentOpenings.map((job, index) => (
                  <Card key={index} className="p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-heading font-semibold text-2xl text-cccs-purple-primary mb-2">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          <span className="px-3 py-1 bg-cccs-purple-light text-cccs-purple-primary text-sm rounded-full">
                            {job.department}
                          </span>
                          <span className="px-3 py-1 bg-cccs-purple-light text-cccs-purple-primary text-sm rounded-full">
                            {job.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-foreground/80 mb-4">{job.description}</p>
                    {job.requirements && (
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {job.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2 text-foreground/80">
                              <span className="text-cccs-purple-primary mt-1">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <Button className="mt-4">Apply Now</Button>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center max-w-2xl mx-auto">
                <Card className="p-12">
                  <Briefcase className="h-16 w-16 text-cccs-purple-primary mx-auto mb-6" />
                  <h3 className="font-heading font-semibold text-xl mb-4">
                    No Current Openings
                  </h3>
                  <p className="text-lg text-foreground/80 mb-6">
                    We currently have no open positions. Please check back soon or submit your resume for future opportunities.
                  </p>
                  <p className="text-muted-foreground">
                    We're always looking for talented educators and staff who share our passion for Christ-centered education.
                  </p>
                </Card>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Application Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Requirements */}
              <Card className="p-8">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  General Requirements
                </h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Strong Christian faith and commitment to Christ-centered education</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Teaching positions require appropriate state certification or degree</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Background check and fingerprint clearance (IVP card)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Professional references from previous employers or colleagues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Alignment with our Statement of Faith and educational philosophy</span>
                  </li>
                </ul>
              </Card>

              {/* How to Apply */}
              <Card className="p-8 bg-cccs-purple-light/30">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  How to Apply
                </h3>
                <ol className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-cccs-purple-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      1
                    </span>
                    <span>Review our current openings above or submit your resume for future consideration</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-cccs-purple-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      2
                    </span>
                    <span>Email your resume and cover letter to the address below</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-cccs-purple-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      3
                    </span>
                    <span>Include a brief statement of faith and your educational philosophy</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-cccs-purple-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      4
                    </span>
                    <span>Qualified candidates will be contacted for an interview</span>
                  </li>
                </ol>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-cccs-purple-light/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-6">
              Questions About Employment?
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8">
              Contact our school office for more information about career opportunities at CCCS.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <a href="mailto:office@cccswarriors.org?subject=Career%20Inquiry">
                <Button size="lg" className="inline-flex items-center gap-2 text-lg px-8 py-6">
                  <Mail className="h-5 w-5" />
                  Email Us
                </Button>
              </a>
              <a href="tel:5207312100">
                <Button size="lg" variant="outline" className="inline-flex items-center gap-2 text-lg px-8 py-6">
                  <Phone className="h-5 w-5" />
                  Call Us
                </Button>
              </a>
            </div>
            <div className="space-y-2 text-muted-foreground">
              <p>Office: (520) 731-2100</p>
              <p>Email: office@cccswarriors.org</p>
              <p className="text-sm mt-4">Office hours: Monday-Friday, 8:15 AM - 3:15 PM</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
