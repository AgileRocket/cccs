/**
 * Teacher and Staff Data
 *
 * This file contains data for all teachers and staff members at CCCS.
 * Used by the "Get to Know Us" page and other people-related features.
 */

export type SchoolLevel = "Elementary" | "Junior High" | "High School" | "All";

export interface Teacher {
  id: string;
  name: string;
  role: string;
  schoolLevel: SchoolLevel;
  image: string;
  bio?: string;
  education?: string;
  specialties?: string[];
  yearsOfExperience?: number;
  email?: string;
}

/**
 * Teacher data - Placeholder entries
 * Replace with real teacher information as it becomes available
 */
/**
 * NOTE: Currently using calvary-131.jpg as placeholder for all teachers.
 * Replace these image paths with actual teacher photos as they become available.
 * Recommended image size: 400x500px (portrait) or 600x600px (square)
 */
export const teachers: Teacher[] = [
  {
    id: "teacher-1",
    name: "Mrs. Anderson",
    role: "Elementary Teacher",
    schoolLevel: "Elementary",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Dedicated to nurturing young minds and fostering a love for learning.",
  },
  {
    id: "teacher-2",
    name: "Mr. Williams",
    role: "Math & Science Teacher",
    schoolLevel: "Junior High",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Passionate about making STEM subjects accessible and exciting.",
  },
  {
    id: "teacher-3",
    name: "Ms. Rodriguez",
    role: "English Teacher",
    schoolLevel: "High School",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Inspiring students through literature and creative writing.",
  },
  {
    id: "teacher-4",
    name: "Mrs. Thompson",
    role: "Principal",
    schoolLevel: "All",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Leading our school community with faith, vision, and dedication.",
  },
  {
    id: "teacher-5",
    name: "Mr. Davis",
    role: "History Teacher",
    schoolLevel: "High School",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Bringing history to life through engaging stories and discussions.",
  },
  {
    id: "teacher-6",
    name: "Miss Parker",
    role: "Music Teacher",
    schoolLevel: "All",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Cultivating musical talents and worship through song.",
  },
  {
    id: "teacher-7",
    name: "Coach Martinez",
    role: "PE & Athletics",
    schoolLevel: "Junior High",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Building character and teamwork through sports and physical education.",
  },
  {
    id: "teacher-8",
    name: "Mrs. Chen",
    role: "Art Teacher",
    schoolLevel: "Elementary",
    image: "/graphics/photos/get_to_know_us/calvary-131.jpg",
    bio: "Encouraging creativity and self-expression through visual arts.",
  },
];

/**
 * Get teachers by school level
 */
export function getTeachersBySchool(level: SchoolLevel): Teacher[] {
  if (level === "All") {
    return teachers;
  }
  return teachers.filter(
    (teacher) => teacher.schoolLevel === level || teacher.schoolLevel === "All"
  );
}

/**
 * Get all unique school levels from teachers
 */
export function getSchoolLevels(): SchoolLevel[] {
  return ["Elementary", "Junior High", "High School"];
}

/**
 * Get teacher by ID
 */
export function getTeacherById(id: string): Teacher | undefined {
  return teachers.find((teacher) => teacher.id === id);
}
