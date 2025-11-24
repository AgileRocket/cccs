"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Teacher } from "@/lib/people-data";

interface TeacherDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: Teacher | null;
}

export function TeacherDialog({
  isOpen,
  onOpenChange,
  teacher,
}: TeacherDialogProps) {
  if (!teacher) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-heading font-bold text-cccs-purple-primary">
            {teacher.name}
          </DialogTitle>
          <DialogDescription className="text-lg text-muted-foreground">
            {teacher.role}
            {teacher.schoolLevel !== "All" && ` • ${teacher.schoolLevel}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Teacher Image */}
          <div className="relative w-full h-64 rounded-lg overflow-hidden">
            <Image
              src={teacher.image}
              alt={teacher.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Bio Section */}
          {teacher.bio && (
            <div>
              <h3 className="text-lg font-heading font-semibold text-cccs-purple-primary mb-2">
                About
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {teacher.bio}
              </p>
            </div>
          )}

          {/* Education Section - Future */}
          {teacher.education && (
            <div>
              <h3 className="text-lg font-heading font-semibold text-cccs-purple-primary mb-2">
                Education
              </h3>
              <p className="text-muted-foreground">{teacher.education}</p>
            </div>
          )}

          {/* Specialties Section - Future */}
          {teacher.specialties && teacher.specialties.length > 0 && (
            <div>
              <h3 className="text-lg font-heading font-semibold text-cccs-purple-primary mb-2">
                Specialties
              </h3>
              <div className="flex flex-wrap gap-2">
                {teacher.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-cccs-purple-light text-cccs-purple-primary rounded-full text-sm"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience Section - Future */}
          {teacher.yearsOfExperience !== undefined && (
            <div>
              <h3 className="text-lg font-heading font-semibold text-cccs-purple-primary mb-2">
                Experience
              </h3>
              <p className="text-muted-foreground">
                {teacher.yearsOfExperience} years of teaching experience
              </p>
            </div>
          )}

          {/* Contact Section - Future */}
          {teacher.email && (
            <div>
              <h3 className="text-lg font-heading font-semibold text-cccs-purple-primary mb-2">
                Contact
              </h3>
              <a
                href={`mailto:${teacher.email}`}
                className="text-cccs-purple-accent hover:underline cursor-pointer"
              >
                {teacher.email}
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
