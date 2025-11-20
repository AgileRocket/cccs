import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "High School Spiritual Life",
  description: "Spiritual life programs at CCCS High School",
};

export default function SpiritualLifePage() {
  return (
    <div className="min-h-screen bg-white">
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

          {/* Worship & Daily Devotions Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/High School/spiritual-life/1.webp"
                    alt="Worship & Daily Devotions"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  WORSHIP & DAILY DEVOTIONS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  School starts every day with a time of prayer, praise, and worship completely led by students. Our mission to love God, love people, and love out loud begins with our relationship with the Lord. Likewise, everyday at CCHS starts with worshipping the Lord! Students in all High School grades may join the worship team.
                </p>
              </div>
            </div>
          </div>

          {/* Bible Class Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row-reverse gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/High School/spiritual-life/2.avif"
                    alt="Bible Class"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  BIBLE CLASS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  Every day, students at CCHS gather for Bible class. Topics covered in Bible class are differentiated by grade level. In line with our Core Values, Bible class includes verse-by-verse study of the Word of God and chapel, taught by our Calvary Tucson Pastors.
                </p>
              </div>
            </div>
          </div>

          {/* High School Retreats Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/High School/spiritual-life/3.avif"
                    alt="High School Retreats"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  HIGH SCHOOL RETREATS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  At the start of each quarter, CCHS students stop to focus on what's important: their relationship with God. We take the day to go on hikes, visit Christian Universities, go to Day Camp, and go to the park throughout the year for solid Biblical teaching, Worship and Activities that bring us closer to Christ. These retreats are one of the best parts of the year!
                </p>
              </div>
            </div>
          </div>

          {/* Worship Nights Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row-reverse gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/High School/spiritual-life/4.avif"
                    alt="Worship Nights"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  WORSHIP NIGHTS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  Each quarter, students organize a worship night. This is a time to stop and praise God for his great love. These worship nights are a truly remarkable experience where we fellowship over food, join together in praise & worship, and spend time in God's word. Families and Friends are welcome to join in and sing along.
                </p>
              </div>
            </div>
          </div>

          {/* Missions Section */}
          <div className="mb-20">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/Schools/High School/spiritual-life/5.avif"
                    alt="Missions"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
                  MISSIONS
                </h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  Students take part in week-long missions trips every year, going to other communities and sharing the Gospel. This is a great opportunity for students to be equipped, discipled, and learn God's calling on their life by actually going out and being doers of the word. As the Lord calls, we also go on other missions trips to help in times of need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
