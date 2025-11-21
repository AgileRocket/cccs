import {
  GraduationCap,
  Calendar,
  FileText,
  Users,
  ClipboardCheck,
  PartyPopper,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface JourneyStep {
  id: string;
  number: number;
  title: string;
  shortTitle: string; // For mobile tabs
  description: string;
  icon: LucideIcon;
  imagePlaceholder: string; // Placeholder image URL
  content: {
    overview: string;
    details: string[];
    actionText?: string;
    actionLink?: string;
  };
}

export const journeySteps: JourneyStep[] = [
  {
    id: "tour",
    number: 1,
    title: "Tour",
    shortTitle: "Tour",
    description:
      "The first step in enrollment is scheduling a tour by calling (520) 731-2100.",
    icon: Calendar,
    imagePlaceholder: "/graphics/photos/apply_hero_files/1PvKphUB646TJyRJoMGfnIaHU.jpg",
    content: {
      overview:
        "The first step in enrollment is scheduling a tour by calling (520) 731-2100. We'll find a time that works for you and your student. The tour includes a walkthrough of our facility, a meeting with the Principal, and a chance to ask questions. Plan for about 30 minutes, and feel free to bring a Bible, notepad, and your questions.",
      details: [],
    },
  },
  {
    id: "application",
    number: 2,
    title: "Application",
    shortTitle: "Application",
    description:
      "If CCS is right for your student, print and complete our application via the Apply link.",
    icon: FileText,
    imagePlaceholder: "/graphics/photos/apply_hero_files/BhywrQV25rPfOGla97KTLNVh4tk.jpg",
    content: {
      overview:
        "If CCS is right for your student, print and complete our application via the Apply link. Submit it with the $50 non-refundable fee, and our Admissions Team will schedule a meeting with the Principal.",
      details: [],
      actionText: "Get Application",
      actionLink: "#",
    },
  },
  {
    id: "placement",
    number: 3,
    title: "Placement Test",
    shortTitle: "Placement",
    description:
      "The placement test helps us understand your student's unique strengths and needs.",
    icon: ClipboardCheck,
    imagePlaceholder: "/graphics/photos/apply_hero_files/Da3kSXlOGoQSwV3sfKDdC20gy4.jpg",
    content: {
      overview:
        "The placement test helps us understand your student's unique strengths and needs, ensuring they are set up for success from the start. It's an important step in tailoring their educational journey at CCS!",
      details: [],
    },
  },
  {
    id: "shadow",
    number: 4,
    title: "Shadow Day",
    shortTitle: "Shadow",
    description:
      "After touring, students can join a Shadow Day to experience classes and see if CCS is the right fit.",
    icon: Users,
    imagePlaceholder: "/graphics/photos/apply_hero_files/eLCcC3i3RHyx1vzMcrBEE2uwRs.jpg",
    content: {
      overview:
        "After touring, students can join a Shadow Day to experience classes and see if CCS is the right fit. They'll be paired with a current student for up to half a day. Simply provide three preferred dates to schedule.",
      details: [],
    },
  },
  {
    id: "interview",
    number: 5,
    title: "Family Interview",
    shortTitle: "Interview",
    description:
      "CCS is a covenant Christian school, enrolling families with a strong, visible relationship with Jesus Christ.",
    icon: GraduationCap,
    imagePlaceholder: "/graphics/photos/apply_hero_files/HoQ1hBg9r1kNBZJ6NQlHyp6vjl4.jpg",
    content: {
      overview:
        "CCS is a covenant Christian school, enrolling families with a strong, visible relationship with Jesus Christ. The family interview ensures a shared commitment to our spiritual mission. All household members should attend, and the admissions team will make a final decision afterward.",
      details: [],
    },
  },
  {
    id: "firstday",
    number: 6,
    title: "First Day!",
    shortTitle: "First Day",
    description:
      "Welcome to the CCS family! Your student's first day marks the beginning of an exciting journey.",
    icon: PartyPopper,
    imagePlaceholder: "/graphics/photos/apply_hero_files/QWcCVHaGgJO3go1SD6EaONFV0U.jpg",
    content: {
      overview:
        "Welcome to the CCS family! Your student's first day marks the beginning of an exciting journey filled with faith, learning, and growth. We can't wait to see all they'll accomplish!",
      details: [],
    },
  },
];
