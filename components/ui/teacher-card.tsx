"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface TeacherCardProps {
  id: string;
  name: string;
  role: string;
  image: string;
  onClick: () => void;
  className?: string;
}

export function TeacherCard({
  name,
  role,
  image,
  onClick,
  className,
}: TeacherCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-lg transition-all duration-300 hover:shadow-2xl cursor-pointer",
        "w-full text-left focus:outline-none focus:ring-2 focus:ring-cccs-purple-primary focus:ring-offset-2",
        className
      )}
      aria-label={`View ${name}'s profile`}
    >
      {/* Image */}
      <div className="relative h-80 w-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      {/* Content overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-2xl font-heading font-bold mb-1 text-white">
          {name}
        </h3>
        <p className="text-sm text-white/90">{role}</p>
      </div>

      {/* Hover indicator */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cccs-purple-primary/20">
        <div className="bg-white text-cccs-purple-primary px-4 py-2 rounded-lg font-medium">
          View Profile
        </div>
      </div>
    </button>
  );
}
