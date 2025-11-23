import Image from "next/image";
import type { Metadata } from "next";
import {
  Scroll,
  GraduationCap,
  Award,
  UserCircle,
  BookOpen,
  GraduationCap as Diploma,
  Mail
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconTicker } from "./_components/icon-ticker";

export const metadata: Metadata = {
  title: "Alumni | Calvary Chapel Christian School",
  description: "Join the CCCS alumni community. Stay connected with fellow Warriors, share your story, and give back to your alma mater.",
  openGraph: {
    title: "Alumni",
    description: "Once a Warrior, Always a Warrior - Stay connected with CCCS",
    images: ["/graphics/photos/alumni.avif"],
  },
};

export default function AlumniPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-white pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1
              className="text-[50px] font-heading font-semibold text-center mb-12"
              style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
            >
              Alumni Resources
            </h1>

            {/* Hero Image and Text */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
              {/* Image */}
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative w-full aspect-video">
                  <Image
                    src="/graphics/photos/alumni.avif"
                    alt="CCCS Alumni community"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Text */}
              <div>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Congratulations on graduating from Calvary Chapel Christian School! As alumni, there are still many times you'll want to keep in touch with CCCS. This page contains a number of alumni resources as well as ways for you to keep connected with the CCCS Warriors family!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Icon Ticker */}
      <IconTicker />

      {/* Three Column Cards Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Transcripts Card */}
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Scroll className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold">
                    Transcripts
                  </h3>
                </div>

                <div className="space-y-4 text-foreground/80">
                  <div>
                    <p className="mb-2">
                      <span className="font-semibold">Unofficial:</span> Prepared within 1-3 days, then printed or emailed as needed.
                    </p>
                  </div>

                  <div>
                    <p className="mb-2">
                      <span className="font-semibold">Official:</span> Transcripts are mailed directly to requesting employers or universities, usually within a week.
                    </p>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-sm">
                      For copies, fill out the{" "}
                      <a
                        href="#"
                        className="text-cccs-purple-accent hover:underline font-medium"
                      >
                        Transcript Request Form
                      </a>{" "}
                      and submit it in person or by email.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Graduation Ceremony Card */}
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <GraduationCap className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold">
                    Graduation Ceremony
                  </h3>
                </div>

                <div className="space-y-3 text-foreground/80">
                  <p className="mb-4">
                    Graduation ceremonies are archived on the school's YouTube page.
                  </p>

                  <div className="max-h-48 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-cccs-purple-primary/20 scrollbar-track-transparent">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <a
                          href="https://www.youtube.com/watch?v=6Be3GPL8HSg"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cccs-purple-accent hover:underline"
                        >
                          Class of 2025 Graduation
                        </a>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <a
                          href="https://www.youtube.com/watch?v=JlNHJcBrgHE"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cccs-purple-accent hover:underline"
                        >
                          Class of 2024 Graduation
                        </a>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <a
                          href="https://www.youtube.com/watch?v=pIYblSdRoXk&t=1s"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cccs-purple-accent hover:underline"
                        >
                          Class of 2023 Graduation
                        </a>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <a
                          href="https://www.youtube.com/watch?v=63shz6qgBHI"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cccs-purple-accent hover:underline"
                        >
                          Class of 2022 Graduation
                        </a>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <a
                          href="https://www.youtube.com/watch?v=GSPo7f1JvfY"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cccs-purple-accent hover:underline"
                        >
                          Class of 2021 Graduation
                        </a>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cccs-purple-primary mt-1">•</span>
                        <a
                          href="https://www.youtube.com/watch?v=f2rswLKHzAY"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cccs-purple-accent hover:underline"
                        >
                          Class of 2020 Graduation
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Keep in Touch Card */}
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-indigo-100 rounded-lg">
                    <Mail className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold">
                    Keep in Touch
                  </h3>
                </div>

                <div className="space-y-4 text-foreground/80">
                  <p>
                    From time to time, CCCS will reach out to you for various reasons. We also want to hear about the amazing things God is doing in your life! To make sure we have the most up to date contact information, please send us an email at:
                  </p>

                  <div className="pt-4">
                    <a
                      href="mailto:office@cccswarriors.org"
                      className="text-cccs-purple-accent hover:underline text-lg font-medium"
                    >
                      office@cccswarriors.org
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Original Content - Alumni Network Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Join Our Alumni Network
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Stay Connected */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <UserCircle className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Stay Connected
                </h3>
                <p className="text-muted-foreground">
                  Connect with fellow Warriors and build lasting relationships with classmates and teachers.
                </p>
              </Card>

              {/* Share Your Story */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <Award className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Share Your Story
                </h3>
                <p className="text-muted-foreground">
                  Inspire current students by sharing your journey and the impact CCCS had on your life.
                </p>
              </Card>

              {/* Give Back */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <BookOpen className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Give Back
                </h3>
                <p className="text-muted-foreground">
                  Support the next generation through mentorship, volunteering, or financial contributions.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
