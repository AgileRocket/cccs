"use client";

import { useState } from "react";
import { Teacher } from "@/lib/people-data";
import { TeacherCard } from "@/components/ui/teacher-card";
import { TeacherDialog } from "@/components/ui/teacher-dialog";

interface TeacherGridProps {
  teachers: Teacher[];
  className?: string;
}

export function TeacherGrid({ teachers, className }: TeacherGridProps) {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCardClick = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setIsDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      // Small delay before clearing selected teacher to allow dialog close animation
      setTimeout(() => setSelectedTeacher(null), 200);
    }
  };

  return (
    <>
      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${className || ""}`}
      >
        {teachers.map((teacher) => (
          <TeacherCard
            key={teacher.id}
            id={teacher.id}
            name={teacher.name}
            role={teacher.role}
            image={teacher.image}
            onClick={() => handleCardClick(teacher)}
          />
        ))}
      </div>

      <TeacherDialog
        isOpen={isDialogOpen}
        onOpenChange={handleDialogClose}
        teacher={selectedTeacher}
      />
    </>
  );
}
