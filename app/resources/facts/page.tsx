import Image from "next/image";
import type { Metadata } from "next";
import { Play, Link as LinkIcon, GraduationCap, DollarSign, Calendar, Users, Phone, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "FACTS SIS | Calvary Chapel Christian School",
  description: "Access student information, grades, attendance, and family management through FACTS Student Information System at CCCS.",
  openGraph: {
    title: "FACTS SIS",
    description: "Student Information System for CCCS families - access grades, attendance, and more",
    images: ["/graphics/photos/facts.svg"],
  },
};

export default function FactsPage() {
  return (
    <>
      {/* Hero Section with FACTS logo */}
      <section className="bg-white pb-12 md:pb-20 -mt-28 pt-34 md:pt-38">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* FACTS Logo */}
            <div className="relative w-full max-w-xl mx-auto mb-12">
              <div className="relative w-full h-48">
                <Image
                  src="/graphics/photos/facts.svg"
                  alt="FACTS Student Information System logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Description Text */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
                CCS schools use FACTS SIS as School Management Software. FACTS SIS streamlines all aspects of school data management including announcements, calendar, attendance, grades, behavior, and registration. In order to enhance security measures for Parents, Staff and Faculty, FACTS SIS utilizes a user name and password security authentication system.
              </p>
            </div>

            {/* Portal Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* Start Here */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white border-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Play className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold">Start Here</h3>
                </div>
                <a
                  href="#"
                  className="block w-full bg-[#3d2e3f] hover:bg-[#2d1e2f] text-white text-center py-3 px-6 rounded-md transition-colors font-medium"
                >
                  New Account
                </a>
              </Card>

              {/* Family Portal */}
              <Card className="p-8 hover:shadow-lg transition-shadow bg-white border-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <LinkIcon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold">Family Portal</h3>
                </div>
                <a
                  href="https://accounts.renweb.com/Account/Login?ReturnUrl=%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3DfamilyPortalCode%26redirect_uri%3Dhttps%253A%252F%252Ffamilyportal.renweb.com%252Fsignin-oidc%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520familyPortalUserInfo%2520familyPortalUserConfig%2520offline_access%2520ftApi%26code_challenge%3DFd9oCynv2Ueh6snFPgyu7UOzLJ8_l3ZNr7H4QF8Hpfs%26code_challenge_method%3DS256%26response_mode%3Dform_post%26nonce%3D638732637377356335.NzdiNzQ5MzYtNDUzMS00MTBlLWE1YWUtYThmZTNhNTUyY2ZiMjRiNjMyMDItYWU1Yi00NzFhLTlhYmItOTFhMDU2M2I5ODNm%26state%3DCfDJ8Lq1N5Cgm6tFnilnlNGlkcEz5MkcoAk-Am-xVJQPGw2Ls6VRpKQYeFuRk2GTIviOO-AFf5dPP68xZjiP19Qas3BO_wHJnTDVF03Gfo3fbqhW9tCxv6hnQYGLfj1y4b7hYzJJkC6jXPUVCqKt2pfpAHukRqb68Cfxrt24DX-OFEJIztyTaDrW0PqWltFIhB1jExUfHLsadb7yjvYjGcqaVHPH3ypz9YmViOuCbyxIkDBL-y2avuz9AkqUbzfvnaeaykr6UYu_I6b7cbfHkVcUrj-JbNsRHjMiw2-z1K_HhYGZ-z02n3itpvxv4YF7mhHwUXuqGgEaDHV6gYqDUc9gg0-SZXddazMynKiCdI1m1X7rxzv868JwmXeMTO3rQefbQPBLdE8ARR8eIG8oY4rIvDIe_a-wfOULpf4meFOhjRJSeYs9-qNgAy1YFqPtk9qs2H4NpkIM6MZEVJxuYVGArUE%26x-client-SKU%3DID_NETSTANDARD2_0%26x-client-ver%3D6.10.0.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#3d2e3f] hover:bg-[#2d1e2f] text-white text-center py-3 px-6 rounded-md transition-colors font-medium"
                >
                  Sign In
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What is FACTS SIS Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Everything You Need in One Place
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* View Grades */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <GraduationCap className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  View Grades
                </h3>
                <p className="text-muted-foreground">
                  Stay up-to-date with your student's academic progress and report cards.
                </p>
              </Card>

              {/* Check Attendance */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <Calendar className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Check Attendance
                </h3>
                <p className="text-muted-foreground">
                  Monitor attendance records and receive notifications about absences.
                </p>
              </Card>

              {/* Manage Payments */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <DollarSign className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Manage Payments
                </h3>
                <p className="text-muted-foreground">
                  Make tuition payments and view your billing statements online.
                </p>
              </Card>

              {/* Update Family Info */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-cccs-purple-light rounded-full">
                    <Users className="h-8 w-8 text-cccs-purple-primary" />
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">
                  Update Family Info
                </h3>
                <p className="text-muted-foreground">
                  Keep your contact information and emergency contacts current.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>


      {/* Help Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[32px] font-heading font-semibold text-center mb-12">
              Need Help?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* First Time Users */}
              <Card className="p-8">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  First-Time Users
                </h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Your login credentials were provided during enrollment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Click "Forgot Password" if you need to reset your password</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Download the FACTS Family app for mobile access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cccs-purple-primary mt-1">•</span>
                    <span>Contact the office if you haven't received your login information</span>
                  </li>
                </ul>
              </Card>

              {/* Contact Support */}
              <Card className="p-8 bg-cccs-purple-light/30">
                <h3 className="font-heading font-semibold text-xl mb-4 text-cccs-purple-primary">
                  Contact Support
                </h3>
                <p className="text-foreground/80 mb-6">
                  Our school office is here to help with any FACTS-related questions.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-cccs-purple-primary" />
                    <a
                      href="tel:5207312100"
                      className="text-foreground/80 hover:text-cccs-purple-accent transition-colors"
                    >
                      (520) 731-2100
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-cccs-purple-primary" />
                    <a
                      href="mailto:office@cccswarriors.org"
                      className="text-foreground/80 hover:text-cccs-purple-accent transition-colors"
                    >
                      office@cccswarriors.org
                    </a>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-6">
                  Office hours: Monday-Friday, 8:15 AM - 3:15 PM
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
