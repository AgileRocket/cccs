"use client";

import {
  Cross,
  GraduationCap,
  Backpack,
  User,
  Award,
  FileCheck,
  Laptop,
  BookOpen,
  FileText,
} from "lucide-react";

const icons = [
  Cross,
  GraduationCap,
  Backpack,
  User,
  Award,
  FileCheck,
  Laptop,
  BookOpen,
  FileText,
];

export function IconTicker() {
  // Triple the icons for wider coverage, then duplicate for seamless loop
  const expandedIcons = [...icons, ...icons, ...icons];

  return (
    <div className="w-full overflow-hidden py-6 bg-cccs-purple-light border-y border-cccs-purple/10">
      <div className="relative">
        <div className="flex animate-scroll-left" style={{ animationDuration: "40s" }}>
          {/* First set */}
          {expandedIcons.map((Icon, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 px-8 md:px-12"
            >
              <Icon
                size={48}
                weight="light"
                className="text-cccs-purple/40"
              />
            </div>
          ))}
          {/* Exact duplicate for seamless 50% loop */}
          {expandedIcons.map((Icon, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 px-8 md:px-12"
            >
              <Icon
                size={48}
                weight="light"
                className="text-cccs-purple/40"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
