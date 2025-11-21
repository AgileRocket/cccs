import { GraduationCap, CheckCircle, Info } from "lucide-react";
import Link from "next/link";

export function ScholarshipInfo() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-cccs-purple-light rounded-full mb-6">
              <GraduationCap className="w-8 h-8 text-cccs-purple" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-cccs-gray-dark mb-4">
              How Scholarships Work
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Arizona offers unique tax credit programs that help families afford private education while providing tax benefits to donors.
            </p>
          </div>

          {/* Eligibility Notice */}
          <div className="bg-cccs-purple-light/50 border border-cccs-purple/20 rounded-xl p-6 mb-10">
            <div className="flex items-start gap-4">
              <Info className="w-6 h-6 text-cccs-purple flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-cccs-gray-dark mb-2">Eligibility Requirement</h3>
                <p className="text-foreground/80">
                  Approved enrollment at CCCS is required before applying for tuition scholarships.
                  Please{" "}
                  <Link
                    href="/admissions/apply#apply-steps?step=2"
                    className="text-cccs-purple font-semibold underline underline-offset-2 hover:text-cccs-purple/80 transition-colors"
                  >
                    complete your enrollment application
                  </Link>{" "}
                  first, then apply for scholarship assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Key Benefits */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-cccs-gray-dark mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                For Families
              </h3>
              <ul className="space-y-3 text-foreground/80">
                <li>• Reduce tuition costs significantly</li>
                <li>• Multiple scholarship sources available</li>
                <li>• Simple application process</li>
                <li>• Funds applied directly to tuition</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-cccs-gray-dark mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                For Donors
              </h3>
              <ul className="space-y-3 text-foreground/80">
                <li>• Dollar-for-dollar Arizona tax credit</li>
                <li>• Support Christian education</li>
                <li>• Help families in your community</li>
                <li>• Easy online donation process</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
