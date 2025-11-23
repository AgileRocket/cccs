import Image from "next/image";
import type { Metadata } from "next";
import { Pizza, Calendar, ShoppingBag, ArrowRight } from "lucide-react";
import { GoogleLogo } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "K-8 Resources | Calvary Chapel Christian School",
  description: "Educational resources, learning tools, and curriculum materials for K-8 students and parents at Calvary Chapel Christian School.",
  openGraph: {
    title: "K-8 Resources",
    description: "Supporting our K-8 learners with quality educational resources and tools",
    images: ["/graphics/photos/k-8_files/nswk9ejpWoQFleSA5P5BogvNAW4.jpg"],
  },
};

export default function K8ResourcesPage() {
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
              K-8 RESOURCES
            </h1>

            {/* Hero Image */}
            <div className="relative w-full max-w-[800px] mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full h-[450px]">
                <Image
                  src="/graphics/photos/k-8_files/nswk9ejpWoQFleSA5P5BogvNAW4.jpg"
                  alt="K-8 students learning in classroom"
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
                  Everything You Need
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Explore tools and guidance to help navigate every step of K-8!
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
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
                <div className="space-y-3 mt-auto">
                  <a
                    href="#"
                    className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium"
                  >
                    <span>K - 4 Menu</span>
                    <ArrowRight className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium"
                  >
                    <span>5 - 8 Menu</span>
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header with Line */}
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px bg-border flex-grow"></div>
              <h2 className="text-2xl font-heading font-semibold text-muted-foreground uppercase tracking-wide">
                Information
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {/* K-8 Calendar */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-indigo-100 rounded-lg flex-shrink-0">
                    <Calendar className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      K-8 Calendar
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Stay updated with important dates, events, and schedules for the school year.
                    </p>
                  </div>
                </div>
                <a
                  href="https://drive.google.com/file/d/14BiNGTVLcR8CH8-mcP_G-04ng4aHxhGP/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-6 py-3 bg-white border-2 border-orange-400 text-foreground rounded-lg hover:bg-orange-50 transition-colors font-medium mt-auto"
                >
                  <span>OPEN</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Card>

              {/* School Store */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white flex flex-col">
                <div className="flex items-start gap-4 mb-6 flex-grow">
                  <div className="p-3 bg-purple-100 rounded-lg flex-shrink-0">
                    <ShoppingBag className="h-8 w-8 text-purple-600" />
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
            </div>
          </div>
        </div>
      </section>

      {/* Need Help Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-6">
              Need More Information?
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8">
              Contact our school office if you have questions about K-8 resources or need additional support.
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
