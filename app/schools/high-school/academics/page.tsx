import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { InfiniteIconTicker } from "@/components/infinite-icon-ticker";
import { CircleCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "High School Academics",
  description: "College & Career Readiness at CCCS High School",
};

export default function AcademicsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Back Link */}
          <Link
            href="/schools/high-school"
            className="inline-flex items-center gap-2 text-cccs-purple-primary hover:text-cccs-purple-accent font-semibold transition-colors mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to High School
          </Link>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-16 text-center">
            College & Career Readiness
          </h1>
        </div>
      </div>

      {/* Scholarships Section */}
      <div className="bg-cccs-purple-light py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6 text-center">
              SCHOLARSHIPS
            </h2>
            <p className="text-center text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
              Many CCHS students receive merit-based and need-based scholarships when going to college. We understand that paying for college is an important part of this process and work closely with students to get the best scholarship package.
            </p>

            {/* Infinite Icon Ticker */}
            <InfiniteIconTicker backgroundColor="#FDF7FF" />
          </div>
        </div>
      </div>

      {/* College Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6 text-center">
              COLLEGE
            </h2>
            <p className="text-center text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
              Students graduating from CCHS already meet admissions requirements for all three State Universities, Grand Canyon University, and often attend college after graduating. Students receive individualized college counseling while at CCHS to better prepare them for the journey ahead and to help them choose the path that will glorify God in all of their pursuits!
            </p>

            {/* University Logos */}
            <div className="flex flex-wrap items-center justify-center gap-20">
              <div>
                <Image
                  src="/university-logos/ua.png"
                  alt="The University of Arizona"
                  width={200}
                  height={80}
                  className="object-contain"
                />
              </div>
              <div>
                <Image
                  src="/university-logos/pima.png"
                  alt="Pima Community College"
                  width={200}
                  height={80}
                  className="object-contain"
                />
              </div>
              <div>
                <Image
                  src="/university-logos/gcu.avif"
                  alt="Grand Canyon University"
                  width={200}
                  height={80}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Career / Technical Education Section */}
      <div className="bg-cccs-purple-light py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6 text-center">
              CAREER / TECHNICAL EDUCATION
            </h2>
            <p className="text-center text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
              some students at CCHS feel called to pursue a career right out of High School. We work closely with Pima County JTED to get them experience and help prepare them for their future careers!
            </p>

            {/* JTED Logo */}
            <div className="flex justify-center">
              <Image
                src="/jted-logo.avif"
                alt="Pima JTED"
                width={200}
                height={100}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Graduation Requirements Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Biblical Worldview Section */}
            <div className="bg-gray-50 rounded-lg p-8 mb-12 max-w-4xl mx-auto">
              <p className="text-center text-gray-700 leading-relaxed">
                At Calvary Christian High School, we value students' spiritual growth and integrate a Biblical Worldview in every class. To ensure students have the opportunity to fulfill God's call on their lives, we've designed our graduation requirements to exceed Arizona High School Graduation requirements and Arizona Board of Regents' College Course Competencies.
              </p>
            </div>

            {/* Graduation Requirements Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-heading font-bold text-gray-900 border-b">COURSE</th>
                  <th className="text-center p-4 font-heading font-bold text-gray-900 border-b">CREDITS</th>
                  <th className="text-center p-4 font-heading font-bold text-gray-900 border-b">AZ HS DIPLOMA</th>
                  <th className="text-center p-4 font-heading font-bold text-gray-900 border-b">AZBOR</th>
                  <th className="text-center p-4 font-heading font-bold text-gray-900 border-b">CCHS</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { course: "English", credits: "4", azhs: true, azbor: true, cchs: true },
                  { course: "Math", credits: "4", azhs: true, azbor: true, cchs: true },
                  { course: "Science", credits: "3", azhs: true, azbor: true, cchs: true },
                  { course: "Social Studies", credits: "3", azhs: true, azbor: true, cchs: true },
                  { course: "Economics", credits: "0.5", azhs: true, azbor: true, cchs: true },
                  { course: "American Government", credits: "0.5", azhs: true, azbor: true, cchs: true },
                  { course: "Fine Arts / Career & Technical Ed", credits: "1", azhs: true, azbor: true, cchs: true },
                  { course: "Elective Credit", credits: "1.5", azhs: true, azbor: true, cchs: true },
                  { course: "Foreign Language", credits: "2", azhs: false, azbor: true, cchs: true },
                  { course: "Bible", credits: "4", azhs: false, azbor: false, cchs: true },
                  { course: "Senior Project", credits: "0.5", azhs: false, azbor: false, cchs: true },
                ].map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="p-4 text-gray-900 border-b">{row.course}</td>
                    <td className="p-4 text-center text-gray-900 border-b">{row.credits}</td>
                    <td className="p-4 text-center border-b">
                      {row.azhs && <CircleCheck className="h-5 w-5 text-indigo-600 mx-auto" />}
                    </td>
                    <td className="p-4 text-center border-b">
                      {row.azbor && <CircleCheck className="h-5 w-5 text-indigo-600 mx-auto" />}
                    </td>
                    <td className="p-4 text-center border-b">
                      {row.cchs && <CircleCheck className="h-5 w-5 text-indigo-600 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
