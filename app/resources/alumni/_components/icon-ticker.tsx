"use client";

import {
  Scroll,
  GraduationCap,
  Award,
  BookOpen,
  FileText,
  UserCircle,
} from "lucide-react";

const icons = [
  Scroll,
  GraduationCap,
  Award,
  BookOpen,
  FileText,
  UserCircle,
];

export function IconTicker() {
  // Triple the icons for wider coverage, then duplicate for seamless loop
  const expandedIcons = [...icons, ...icons, ...icons];

  return (
    <div className="w-full overflow-hidden py-8 bg-cccs-purple-light border-y border-cccs-purple-primary/10">
      <div className="relative">
        <div className="flex animate-scroll-left" style={{ animationDuration: "40s" }}>
          {/* First set */}
          {expandedIcons.map((Icon, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 px-12 md:px-16"
            >
              <Icon
                size={56}
                className="text-cccs-purple-primary/30"
                strokeWidth={1.5}
              />
            </div>
          ))}
          {/* Exact duplicate for seamless 50% loop */}
          {expandedIcons.map((Icon, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 px-12 md:px-16"
            >
              <Icon
                size={56}
                className="text-cccs-purple-primary/30"
                strokeWidth={1.5}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
