import { Metadata } from "next";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Calvary Christian School. Visit us, call, or send a message.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/admissions/Apply/calvary-080.jpg"
        className="h-[40vh]"
      >
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-white">
            <h1 className="text-5xl md:text-6xl font-heading font-bold">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl mt-4">
              We&apos;d love to hear from you
            </p>
          </div>
        </div>
      </HeroSection>

      {/* Contact Info & Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <SectionHeading>Get in Touch</SectionHeading>
                <p className="text-lg text-muted-foreground mb-8">
                  Have questions about admissions, curriculum, or campus life? We&apos;re
                  here to help. Reach out to us and we&apos;ll get back to you soon.
                </p>

                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cccs-purple-light rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-cccs-purple-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-cccs-purple-primary mb-1">
                        Phone
                      </h3>
                      <a
                        href="tel:5207312100"
                        className="text-muted-foreground hover:text-cccs-purple-accent transition-colors"
                      >
                        (520) 731-2100
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cccs-purple-light rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-cccs-purple-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-cccs-purple-primary mb-1">
                        Email
                      </h3>
                      <a
                        href="mailto:office@cccswarriors.org"
                        className="text-muted-foreground hover:text-cccs-purple-accent transition-colors"
                      >
                        office@cccswarriors.org
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cccs-purple-light rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-cccs-purple-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-cccs-purple-primary mb-1">
                        Address
                      </h3>
                      <a
                        href="https://maps.google.com/?q=8725+E+Speedway+Blvd+Tucson+AZ+85710"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-cccs-purple-accent transition-colors"
                      >
                        8725 E Speedway Blvd
                        <br />
                        Tucson, AZ 85710
                      </a>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cccs-purple-light rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-cccs-purple-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-cccs-purple-primary mb-1">
                        Office Hours
                      </h3>
                      <p className="text-muted-foreground">
                        Monday - Friday
                        <br />
                        8:00 AM - 4:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-cccs-purple-light rounded-lg p-8">
                <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-6">
                  Send us a Message
                </h3>
                <form className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-cccs-purple-primary text-white font-medium py-3 px-6 rounded-lg hover:bg-cccs-purple-accent transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-muted">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3374.8676!2d-110.8356!3d32.2367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86d671c5e5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2s8725%20E%20Speedway%20Blvd%2C%20Tucson%2C%20AZ%2085710!5e0!3m2!1sen!2sus!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="CCCS Warriors Location"
        />
      </section>
    </>
  );
}
