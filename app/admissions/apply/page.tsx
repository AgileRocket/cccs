"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTAButton } from "@/components/ui/cta-button";
import { Calendar, ClipboardList, CheckCircle } from "lucide-react";

export default function ApplyPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "application",
          ...data,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit application");
      }

      setFormStatus("success");
      // Reset form
      event.currentTarget.reset();
    } catch (error) {
      console.error("Application submission error:", error);
      setFormStatus("error");
      setErrorMessage("There was an error submitting your application. Please try again or contact us directly.");
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-cccs-purple-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Apply to CCCS Warriors
            </h1>
            <p className="text-xl md:text-2xl">
              Take the first step toward a Christ-centered education
            </p>
          </div>
        </div>
      </section>

      {/* Tour Section */}
      <section id="tour" className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="h-10 w-10 text-white" />
            </div>
            <SectionHeading centered>Schedule a Campus Tour</SectionHeading>
            <p className="text-lg text-muted-foreground mb-8">
              We&apos;d love to show you around! Experience our classrooms, meet our teachers,
              and see what makes CCCS Warriors special. Tours are available Monday-Friday
              during school hours.
            </p>
            <p className="text-lg mb-8">
              Call us at{" "}
              <a href="tel:5207312100" className="text-cccs-purple-accent hover:underline font-semibold">
                (520) 731-2100
              </a>{" "}
              to schedule your personalized campus tour.
            </p>
            <CTAButton href="tel:5207312100" variant="primary" size="lg">
              Call to Schedule Tour
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-cccs-purple-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <ClipboardList className="h-10 w-10 text-white" />
              </div>
              <SectionHeading centered>Application Form</SectionHeading>
              <p className="text-lg text-muted-foreground">
                Complete the form below to begin the application process. We&apos;ll reach out
                within 1-2 business days to schedule a family interview.
              </p>
            </div>

            {formStatus === "success" ? (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-heading font-bold text-green-800 mb-2">
                  Application Submitted!
                </h3>
                <p className="text-lg text-green-700 mb-6">
                  Thank you for your interest in CCCS Warriors. We&apos;ve received your
                  application and will contact you within 1-2 business days.
                </p>
                <CTAButton
                  onClick={() => setFormStatus("idle")}
                  variant="primary"
                  size="md"
                >
                  Submit Another Application
                </CTAButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-cccs-purple-light rounded-lg p-8">
                {/* Parent/Guardian Information */}
                <div className="mb-10">
                  <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-6">
                    Parent/Guardian Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="parentFirstName" className="block text-sm font-medium text-foreground mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="parentFirstName"
                        name="parentFirstName"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="parentLastName" className="block text-sm font-medium text-foreground mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="parentLastName"
                        name="parentLastName"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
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
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Student Information */}
                <div className="mb-10">
                  <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-6">
                    Student Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="studentFirstName" className="block text-sm font-medium text-foreground mb-2">
                        Student First Name *
                      </label>
                      <input
                        type="text"
                        id="studentFirstName"
                        name="studentFirstName"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="studentLastName" className="block text-sm font-medium text-foreground mb-2">
                        Student Last Name *
                      </label>
                      <input
                        type="text"
                        id="studentLastName"
                        name="studentLastName"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="studentGrade" className="block text-sm font-medium text-foreground mb-2">
                        Applying for Grade *
                      </label>
                      <select
                        id="studentGrade"
                        name="studentGrade"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      >
                        <option value="">Select Grade</option>
                        <option value="K">Kindergarten</option>
                        <option value="1">1st Grade</option>
                        <option value="2">2nd Grade</option>
                        <option value="3">3rd Grade</option>
                        <option value="4">4th Grade</option>
                        <option value="5">5th Grade</option>
                        <option value="6">6th Grade</option>
                        <option value="7">7th Grade</option>
                        <option value="8">8th Grade</option>
                        <option value="9">9th Grade</option>
                        <option value="10">10th Grade</option>
                        <option value="11">11th Grade</option>
                        <option value="12">12th Grade</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="studentAge" className="block text-sm font-medium text-foreground mb-2">
                        Student Age *
                      </label>
                      <input
                        type="number"
                        id="studentAge"
                        name="studentAge"
                        min="4"
                        max="19"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="mb-8">
                  <h3 className="text-2xl font-heading font-bold text-cccs-purple-primary mb-6">
                    Additional Information
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="startDate" className="block text-sm font-medium text-foreground mb-2">
                        Desired Start Date *
                      </label>
                      <select
                        id="startDate"
                        name="startDate"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      >
                        <option value="">Select Start Date</option>
                        <option value="Fall 2025">Fall 2025</option>
                        <option value="Spring 2026">Spring 2026</option>
                        <option value="Fall 2026">Fall 2026</option>
                        <option value="As Soon As Possible">As Soon As Possible</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="howDidYouHear" className="block text-sm font-medium text-foreground mb-2">
                        How did you hear about CCCS?
                      </label>
                      <select
                        id="howDidYouHear"
                        name="howDidYouHear"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent"
                      >
                        <option value="">Select one</option>
                        <option value="Friend or Family">Friend or Family</option>
                        <option value="Church">Church</option>
                        <option value="Online Search">Online Search</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Drive By">Drove by campus</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Questions or Comments
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cccs-purple-accent resize-none"
                        placeholder="Tell us anything else you'd like us to know..."
                      />
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {formStatus === "error" && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {errorMessage}
                  </div>
                )}

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="bg-cccs-purple-primary text-white font-medium py-4 px-12 rounded-lg hover:bg-cccs-purple-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                  >
                    {formStatus === "submitting" ? "Submitting..." : "Submit Application"}
                  </button>
                  <p className="text-sm text-muted-foreground mt-4">
                    By submitting this form, you agree to be contacted by CCCS Warriors
                    regarding your application.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-20 bg-cccs-purple-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeading centered>What Happens Next?</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-5xl font-heading font-bold text-cccs-purple-accent mb-3">1</div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                  We Review
                </h3>
                <p className="text-muted-foreground">
                  Our admissions team reviews your application within 1-2 business days
                </p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-heading font-bold text-cccs-purple-accent mb-3">2</div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                  We Connect
                </h3>
                <p className="text-muted-foreground">
                  We&apos;ll call to schedule a family interview and answer any questions
                </p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-heading font-bold text-cccs-purple-accent mb-3">3</div>
                <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-2">
                  Welcome Home
                </h3>
                <p className="text-muted-foreground">
                  Complete enrollment and join the CCCS Warriors family!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
