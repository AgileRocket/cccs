import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Junior High Spiritual Life",
  description: "Spiritual life programs at CCCS Junior High",
};

export default function SpiritualLifePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Back Link */}
          <Link
            href="/schools/jr-high"
            className="inline-flex items-center gap-2 text-cccs-purple-primary hover:text-cccs-purple-accent font-semibold transition-colors mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Junior High
          </Link>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-cccs-purple-primary mb-8 text-center">
            Spiritual Life
          </h1>

          {/* Introduction Paragraphs */}
          <div className="max-w-4xl mx-auto mb-16 space-y-4 text-center">
            <p className="text-base text-gray-700 leading-relaxed">
              At CCHS, students grow closer to Christ while learning in an accredited academic environment. Student-led devotions and worship are one of the defining characteristics of our school culture. We are blessed with kids who truly love Jesus and faculty that integrates the Bible into every one of their subjects. Our Pastoral staff comes alongside the team by teaching weekly chapels and discipling our students. It is our prayer that all students experience the love of Christ and learn a Biblical perspective on life at CCHS.
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              Whether you're a current student, CCHS family member or future Warrior, it is our prayer that you're truly blessed by your time at Calvary Chapel High School.
            </p>
          </div>

          {/* Morning Chapel Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/Junior High/spiritual-life/1.avif"
                    alt="Morning Chapel"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  MORNING CHAPEL (WORSHIP)
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  Junior high students begin each day with a time of prayer, worship, and teaching, led by staff and peers. Chapel serves as a space to grow in faith, build community, and focus hearts on Christ.
                </p>
              </div>
            </div>
          </div>

          {/* Retreat Days Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row-reverse gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/Junior High/spiritual-life/2.avif"
                    alt="Retreat Days"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  RETREAT DAYS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  These special days give students the chance to step away from daily routines, deepen their relationship with God, and bond with classmates through worship, reflection, and fun activities.
                </p>
              </div>
            </div>
          </div>

          {/* Bible Classes Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/Junior High/spiritual-life/3.avif"
                    alt="Bible Classes"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  BIBLE CLASSES
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  Bible classes in junior high encourage students to explore Scripture, ask meaningful questions, and apply biblical truths to their lives. These lessons help build a strong foundation for spiritual growth.
                </p>
              </div>
            </div>
          </div>

          {/* Love Out Loud Projects Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row-reverse gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/Junior High/spiritual-life/4.avif"
                    alt="Love Out Loud Projects"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  LOVE OUT LOUD PROJECTS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  Junior high students live out their faith through service projects that bless the community. These experiences teach compassion and show the importance of sharing God's love in practical ways.
                </p>
              </div>
            </div>
          </div>

          {/* Class Trips Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/Junior High/spiritual-life/5.avif"
                    alt="Class Trips"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  CLASS TRIPS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  Class trips offer students the opportunity to learn, explore, and grow spiritually while building deeper friendships. Each trip is designed to blend fun and faith in meaningful ways.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
