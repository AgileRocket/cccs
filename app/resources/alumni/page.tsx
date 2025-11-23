import Image from "next/image";
import type { Metadata } from "next";
import { Award, Users, Mail, Heart, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
      <section className="bg-cccs-purple-light pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1
              className="text-[50px] font-heading font-semibold text-center mb-12"
              style={{ letterSpacing: '-0.06em', lineHeight: '1em' }}
            >
              ALUMNI
            </h1>

            {/* Hero Image */}
            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full aspect-video">
                <Image
                  src="/graphics/photos/alumni.avif"
                  alt="CCCS Alumni community"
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
                  Once a Warrior, Always a Warrior
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  Stay connected with your CCCS family and continue making an impact in your community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Network Section */}
      <section className="py-20 bg-white">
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
                    <Users className="h-8 w-8 text-cccs-purple-primary" />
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
                    <Heart className="h-8 w-8 text-cccs-purple-primary" />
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

      {/* Ways to Get Involved Section */}
      <section className="py-20 bg-cccs-purple-light/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Ways to Get Involved
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mentor Students */}
              <Card className="p-8">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  Mentor Current Students
                </h3>
                <p className="text-foreground/80 mb-4">
                  Share your experience and wisdom with students preparing for college and career. Your guidance can make a lasting difference.
                </p>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Career Day presentations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>College application advice</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Industry insights and networking</span>
                  </li>
                </ul>
              </Card>

              {/* Attend Events */}
              <Card className="p-8">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  Attend Alumni Events
                </h3>
                <p className="text-foreground/80 mb-4">
                  Reconnect with classmates and celebrate the CCCS community at special events throughout the year.
                </p>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Homecoming celebrations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Class reunions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Special alumni gatherings</span>
                  </li>
                </ul>
              </Card>

              {/* Volunteer */}
              <Card className="p-8">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  Volunteer Your Time
                </h3>
                <p className="text-foreground/80 mb-4">
                  Give back by volunteering at school events, supporting programs, or helping with special projects.
                </p>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>School events and activities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Athletic program support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Fundraising initiatives</span>
                  </li>
                </ul>
              </Card>

              {/* Financial Support */}
              <Card className="p-8">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  Financial Support
                </h3>
                <p className="text-foreground/80 mb-4">
                  Help ensure future generations receive the same Christ-centered education that shaped your life.
                </p>
                <ul className="space-y-2 text-foreground/80 mb-4">
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Scholarship funds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Facility improvements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Program enhancements</span>
                  </li>
                </ul>
                <a
                  href="https://calvary-chapel-christian-school.myhelcim.com/hosted/?token=ac910d51f864624344578c"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="w-full">
                    Make a Gift
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </Button>
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stay Connected Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-[32px] font-heading font-semibold text-cccs-gray-dark mb-6">
              Stay Connected
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8">
              We'd love to hear from you! Update your contact information, share your accomplishments, or let us know how we can stay in touch.
            </p>
            <a href="mailto:office@cccswarriors.org?subject=Alumni%20Update">
              <Button size="lg" className="inline-flex items-center gap-2 text-lg px-8 py-6">
                <Mail className="h-5 w-5" />
                Contact Us
              </Button>
            </a>
            <div className="mt-8 text-muted-foreground">
              <p className="mb-2">Have a story to share? We'd love to feature your success!</p>
              <p className="text-sm">Email us at office@cccswarriors.org</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
