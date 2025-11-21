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
    id: "learn",
    number: 1,
    title: "Learn About CCCS",
    shortTitle: "Learn",
    description:
      "Discover our Christ-centered mission, values, and educational approach",
    icon: GraduationCap,
    imagePlaceholder: "/images/placeholders/campus-overview.jpg",
    content: {
      overview:
        "CCCS Warriors is a Christ-centered school dedicated to academic excellence and spiritual growth. We partner with families to educate the whole child.",
      details: [
        "Biblical worldview integrated across all subjects",
        "Small class sizes with individualized attention",
        "K-12 education on two beautiful campuses",
        "Strong community of families and teachers",
      ],
      actionText: "Explore Our Mission",
      actionLink: "/about",
    },
  },
  {
    id: "visit",
    number: 2,
    title: "Schedule a Campus Visit",
    shortTitle: "Visit",
    description:
      "Tour our facilities, meet our teachers, and experience CCCS in person",
    icon: Calendar,
    imagePlaceholder: "/images/placeholders/campus-tour.jpg",
    content: {
      overview:
        "We'd love to show you around! Experience our classrooms, meet our dedicated teachers, and see what makes CCCS Warriors special.",
      details: [
        "Personalized campus tours Monday-Friday",
        "Meet with administrators and teachers",
        "Observe classes in session",
        "Ask questions about curriculum and programs",
      ],
      actionText: "Call to Schedule Tour",
      actionLink: "tel:5207312100",
    },
  },
  {
    id: "apply",
    number: 3,
    title: "Submit Your Application",
    shortTitle: "Apply",
    description:
      "Complete our online application form to begin the enrollment process",
    icon: FileText,
    imagePlaceholder: "/images/placeholders/application-form.jpg",
    content: {
      overview:
        "Ready to apply? Our simple online application takes about 10 minutes to complete. We'll reach out within 1-2 business days.",
      details: [
        "Fill out parent/guardian information",
        "Provide student details and grade level",
        "Share how you heard about CCCS",
        "Ask any questions you may have",
      ],
      actionText: "Start Application Below",
      actionLink: "#application-form",
    },
  },
  {
    id: "interview",
    number: 4,
    title: "Family Interview",
    shortTitle: "Interview",
    description:
      "Meet with our admissions team to discuss your family's goals and expectations",
    icon: Users,
    imagePlaceholder: "/images/placeholders/family-interview.jpg",
    content: {
      overview:
        "After receiving your application, we'll schedule a family interview to get to know you better and answer your questions.",
      details: [
        "Casual, friendly conversation (30-45 minutes)",
        "Discuss your child's educational needs",
        "Learn about CCCS programs and culture",
        "Share your family's faith journey",
      ],
    },
  },
  {
    id: "review",
    number: 5,
    title: "Application Review",
    shortTitle: "Review",
    description: "Our team evaluates your application and determines next steps",
    icon: ClipboardCheck,
    imagePlaceholder: "/images/placeholders/review-process.jpg",
    content: {
      overview:
        "Our admissions team carefully reviews each application to ensure CCCS is a good fit for your family's needs.",
      details: [
        "Comprehensive review of all application materials",
        "Assessment of grade-level availability",
        "Evaluation of family alignment with CCCS mission",
        "Decision typically within 3-5 business days",
      ],
    },
  },
  {
    id: "welcome",
    number: 6,
    title: "Welcome to CCCS!",
    shortTitle: "Welcome",
    description:
      "Complete enrollment and prepare for an amazing year at CCCS Warriors",
    icon: PartyPopper,
    imagePlaceholder: "/images/placeholders/welcome-celebration.jpg",
    content: {
      overview:
        "Congratulations! We're excited to welcome your family to the CCCS Warriors community. Here's what comes next.",
      details: [
        "Complete enrollment paperwork and tuition agreement",
        "Submit health records and emergency contacts",
        "Attend new family orientation",
        "Meet your child's teacher before the first day",
      ],
    },
  },
];
