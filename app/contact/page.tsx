import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Calvary Christian School. Visit us, call, or send a message.",
};

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Calvary Christian School",
    "image": "https://cccswarriors.org/images/logo.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "8725 E Speedway Blvd",
      "addressLocality": "Tucson",
      "addressRegion": "AZ",
      "postalCode": "85710",
      "addressCountry": "US"
    },
    "telephone": "+1-520-731-2100",
    "email": "office@cccswarriors.org",
    "url": "https://cccswarriors.org",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:15:00",
        "closes": "15:15:00",
        "description": "School hours vary by division"
      }
    ],
    "priceRange": "$$"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Page Header */}
      <section className="bg-gradient-to-br from-cccs-purple-primary to-cccs-purple-accent py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-white text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-3 sm:mb-4">
              Contact Us
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl">
              We&apos;d love to hear from you
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Phone */}
              <div className="bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cccs-purple-light rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                    <Phone className="h-6 w-6 sm:h-7 sm:w-7 text-cccs-purple-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg sm:text-xl text-cccs-purple-primary mb-2">
                    Phone
                  </h3>
                  <a
                    href="tel:5207312100"
                    className="text-base sm:text-lg text-muted-foreground hover:text-cccs-purple-accent transition-colors py-2"
                  >
                    (520) 731-2100
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cccs-purple-light rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                    <Mail className="h-6 w-6 sm:h-7 sm:w-7 text-cccs-purple-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg sm:text-xl text-cccs-purple-primary mb-2">
                    Email
                  </h3>
                  <a
                    href="mailto:office@cccswarriors.org"
                    className="text-base sm:text-lg text-muted-foreground hover:text-cccs-purple-accent transition-colors py-2"
                  >
                    office@cccswarriors.org
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cccs-purple-light rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                    <MapPin className="h-6 w-6 sm:h-7 sm:w-7 text-cccs-purple-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg sm:text-xl text-cccs-purple-primary mb-2">
                    Address
                  </h3>
                  <a
                    href="https://maps.google.com/?q=8725+E+Speedway+Blvd+Tucson+AZ+85710"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base sm:text-lg text-muted-foreground hover:text-cccs-purple-accent transition-colors py-2"
                  >
                    8725 E Speedway Blvd
                    <br />
                    Tucson, AZ 85710
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Hours of Operation */}
      <section className="py-12 sm:py-16 md:py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <SectionHeading centered>Hours of Operation</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mt-8 sm:mt-10 md:mt-12">
            {/* Elementary School */}
            <div className="bg-white rounded-lg p-6 sm:p-8 shadow-md lg:col-span-1 sm:col-span-2">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-cccs-purple-primary mb-4 sm:mb-6 text-center border-b border-border pb-3 sm:pb-4">
                Elementary School
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Mon</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:20am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Tues</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:20am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Wed</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:20am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Thurs</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:20am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Fri</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:20am - 3pm</span>
                </div>
              </div>
            </div>

            {/* Junior High */}
            <div className="bg-white rounded-lg p-6 sm:p-8 shadow-md">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-cccs-purple-primary mb-4 sm:mb-6 text-center border-b border-border pb-3 sm:pb-4">
                Junior High
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Mon</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Tues</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Wed</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Thurs</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Fri</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3pm</span>
                </div>
              </div>
            </div>

            {/* High School */}
            <div className="bg-white rounded-lg p-6 sm:p-8 shadow-md">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-cccs-purple-primary mb-4 sm:mb-6 text-center border-b border-border pb-3 sm:pb-4">
                High School
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Mon</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3:15pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Tues</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3:15pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Wed</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3:15pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Thurs</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3:15pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground text-sm sm:text-base">Fri</span>
                  <span className="text-muted-foreground text-sm sm:text-base">8:15am - 3:15pm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[300px] sm:h-[400px] md:h-[500px] bg-muted">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3376.506!2d-110.8356484!3d32.2367249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86d671a8c4c8c8c9%3A0x8c8c8c8c8c8c8c8c!2s8725%20E%20Speedway%20Blvd%2C%20Tucson%2C%20AZ%2085710!5e0!3m2!1sen!2sus!4v1699999999999"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Calvary Christian School Location - 8725 E Speedway Blvd, Tucson, AZ"
        />
      </section>
    </>
  );
}
