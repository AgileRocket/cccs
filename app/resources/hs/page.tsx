import Image from "next/image";
import type { Metadata } from "next";
import { Pizza, Building2, DollarSign, FastForward, GraduationCap, Calendar, BookOpen, ClipboardList, Palette, ShoppingBag, FileText, ArrowRight } from "lucide-react";
import { GoogleLogo, TrafficSignal } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "High School Resources | Calvary Chapel Christian School",
  description: "High school resources including academic tools, college prep, and learning platforms for CCCS students preparing for their future.",
  openGraph: {
    title: "High School Resources",
    description: "Preparing for your future with quality educational resources and college prep tools",
    images: ["/graphics/photos/hs_resources_files/zuOkjSPL1wTOqDcZHCpsStHPjM.png"],
  },
};

export default function HSResourcesPage() {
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
              HIGH SCHOOL RESOURCES
            </h1>

            {/* Hero Image */}
            <div className="relative w-full max-w-[800px] mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full h-[450px]">
                <Image
                  src="/graphics/photos/hs_resources_files/zuOkjSPL1wTOqDcZHCpsStHPjM.png"
                  alt="High school students in classroom"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="bg-white rounded-full px-8 py-6 shadow-lg">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-4">
                  Preparing for Your Future
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Explore tools and guidance to help navigate every step of the high school journey!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header with Line */}
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px bg-border flex-grow"></div>
              <h2 className="text-2xl font-heading font-semibold text-muted-foreground uppercase tracking-wide">
                School
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
              {/* Google Classroom */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                    <GoogleLogo className="h-8 w-8 text-blue-600" weight="bold" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      Google Classroom
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      A digital platform that streamlines assignments, communication, and collaboration for students and teachers.
                    </p>
                  </div>
                </div>
                <a
                  href="https://classroom.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* Lunch Menu */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-indigo-100 rounded-lg flex-shrink-0">
                    <Pizza className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      Lunch Menu
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Explore the daily lunch menu to see delicious and nutritious meal options for students.
                    </p>
                  </div>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* School Profile */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-purple-100 rounded-lg flex-shrink-0">
                    <Building2 className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      School Profile
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Check out our school information along with our mission and vision!
                    </p>
                  </div>
                </div>
                <a
                  href="/about"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Seniors Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header with Line */}
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px bg-border flex-grow"></div>
              <h2 className="text-2xl font-heading font-semibold text-muted-foreground uppercase tracking-wide">
                Seniors
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
              {/* FAFSA */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                    <DollarSign className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      FAFSA
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Free Application for Federal Student Aid
                    </p>
                  </div>
                </div>
                <a
                  href="https://studentaid.gov/h/apply-for-aid/fafsa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* College Green Light */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-green-100 rounded-lg flex-shrink-0">
                    <TrafficSignal className="h-8 w-8 text-green-600" weight="bold" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      College Green Light
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Connects students to scholarships, colleges, and resources to help make higher education accessible and affordable.
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.appily.com/guidance/counselors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* Fast Web */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-purple-100 rounded-lg flex-shrink-0">
                    <FastForward className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      Fast Web
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Personalized scholarship matches to help students find funding for their education quickly and easily.
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.fastweb.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* Rembrant Grad */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-indigo-100 rounded-lg flex-shrink-0">
                    <GraduationCap className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      Rembrant Grad
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Cap and gown ordering made simple, offering high-quality graduation attire to celebrate your achievement in style.
                    </p>
                  </div>
                </div>
                <a
                  href="https://rembrandtgrad.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header with Line */}
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px bg-border flex-grow"></div>
              <h2 className="text-2xl font-heading font-semibold text-muted-foreground uppercase tracking-wide">
                Information
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
              {/* HS Calendar */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-indigo-100 rounded-lg flex-shrink-0">
                    <Calendar className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      HS Calendar
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Stay updated with important dates, events, and schedules for the school year.
                    </p>
                  </div>
                </div>
                <a
                  href="https://drive.google.com/file/d/157fLwdhXr4OZxISi-94_XsqhFShIDPMM/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* Course Catalog */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                    <BookOpen className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      Course Catalog
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Explore our full course catalog to help you plan your education.
                    </p>
                  </div>
                </div>
                <a
                  href="https://drive.google.com/file/d/1DUib9tRQjHV9ZLQptm9xcsIxZQ1gq49E/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* HS Supply List */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-purple-100 rounded-lg flex-shrink-0">
                    <ClipboardList className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      HS Supply List
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Find the essential school supplies needed for a successful year.
                    </p>
                  </div>
                </div>
                <a
                  href="https://drive.google.com/file/d/1i6VtpBLWOMBb-ktSvF-0mv57QCLGwkwt/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* Art Supply List */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-pink-100 rounded-lg flex-shrink-0">
                    <Palette className="h-8 w-8 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      Art Supply List
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Check the required materials for art classes and creative projects.
                    </p>
                  </div>
                </div>
                <a
                  href="https://drive.google.com/file/d/1wbkPEDvdo9eXx4hajhAH3yF7QMjPQbHL/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* School Store */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-orange-100 rounded-lg flex-shrink-0">
                    <ShoppingBag className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      School Store
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Shop for school spirit items, uniforms, and other essentials.
                    </p>
                  </div>
                </div>
                <a
                  href="https://calvary-chapel-christian-school.helcim.app/quick-order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* Transcript Request */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-gray-50 flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-teal-100 rounded-lg flex-shrink-0">
                    <FileText className="h-8 w-8 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      Transcript Request
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Easily request and access your official high school transcripts.
                    </p>
                  </div>
                </div>
                <a
                  href="https://drive.google.com/file/d/1MtbTcvGGrBA4S3lbtPVSP_1wWIkYB-Dm/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Need Help Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-6">
              Need More Information?
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8">
              Contact our school office if you have questions about high school resources, college preparation, or need additional support.
            </p>
            <div className="space-y-2 text-muted-foreground">
              <p>Phone: <a href="tel:5207312100" className="text-cccs-purple-primary hover:underline">(520) 731-2100</a></p>
              <p>Email: <a href="mailto:office@cccswarriors.org" className="text-cccs-purple-primary hover:underline">office@cccswarriors.org</a></p>
              <p className="text-sm mt-4">Office hours: Monday-Friday, 8:15 AM - 3:15 PM</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
