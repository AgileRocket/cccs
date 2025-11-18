/**
 * School Page Data Configuration
 *
 * Centralized data for all school pages to eliminate duplication
 * and enable data-driven rendering of school pages.
 */

import {
  Heart,
  BookOpen,
  Users,
  Sparkles,
  Brain,
  Compass,
  Shield,
  Rocket,
  GraduationCap,
  Target,
  Globe,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface CurriculumCategory {
  title: string;
  items: string[];
}

export interface SchoolPageData {
  // Hero Section
  hero: {
    title: string;
    subtitle: string;
    grades: string;
    videoSrc: string;
    posterSrc: string;
  };

  // Welcome Section (video + text side-by-side)
  welcome?: {
    videoSrc: string;
    posterSrc?: string;
    paragraphs: string[];
  };

  // Goals Section
  goals?: {
    items: { text: string }[];
    images: string[];
  };

  // Overview Section
  overview: {
    heading: string;
    content: string;
  };

  // Features Section
  features: {
    heading: string;
    subtitle: string;
    items: Feature[];
  };

  // Curriculum Section
  curriculum: {
    heading: string;
    categories: CurriculumCategory[];
  };

  // Additional content (varies by school)
  additionalSection?: {
    heading: string;
    content: string | React.ReactNode;
  };

  // CTA Section
  cta: {
    heading: string;
    description: string;
  };
}

// Elementary School Data
export const elementaryData: SchoolPageData = {
  hero: {
    title: "Elementary School",
    subtitle: "Building Foundations of Faith and Learning",
    grades: "Grades K-5 • Ages 5-11",
    videoSrc: "/videos/elementary_compressed.mp4",
    posterSrc: "/videos/elementary-poster.jpeg",
  },

  welcome: {
    videoSrc: "/videos/elementary_compressed.mp4",
    posterSrc: "/videos/elementary-poster.jpeg",
    paragraphs: [
      "Welcome to CCS, where we partner with families to nurture a lifelong love for Jesus in every child. From Kindergarten through 6th grade, our mission is to plant seeds of faith and cultivate a strong foundation in God's Word. In the early years, we focus on teaching children about the love and joy of life in Christ, creating an environment where they can grow spiritually, academically, and socially. Through intentional discipleship, we help them develop kind hearts, godly character, and a readiness for life guided by biblical principles.",
      "As students mature, we continue to teach, train, and encourage them to make Christ-centered choices. By fostering accountability and a love for God, we prepare our children to embrace the challenges of middle school and beyond as confident disciples of Jesus. At CCS, every step of our program is designed to help your child flourish in their faith and their future. We look forward to partnering with your family on this incredible journey!",
    ],
  },

  goals: {
    items: [
      { text: "Loving Jesus" },
      { text: "Learning the Bible" },
      { text: "Kind Hearts" },
      { text: "Spiritual Growth" },
      { text: "Making Good Choices" },
      { text: "Helping Others" },
      { text: "Following God's Path" },
      { text: "Building Strong Faith" },
    ],
    images: [
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-033.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-027.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-026.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-032.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-018.jpg",
    ],
  },

  overview: {
    heading: "Where Learning Comes Alive",
    content:
      "Our elementary program creates a nurturing environment where young students develop strong academic skills while growing in their relationship with Christ. Through engaging, hands-on learning experiences, we lay the groundwork for lifelong success in faith, character, and scholarship.",
  },

  features: {
    heading: "Elementary Distinctives",
    subtitle: "What makes our elementary program special",
    items: [
      {
        icon: Heart,
        title: "Nurturing Environment",
        description:
          "Small class sizes ensure every child receives individual attention and care. Our teachers know each student by name and nurture their unique gifts and abilities.",
      },
      {
        icon: BookOpen,
        title: "Strong Academics",
        description:
          "Rigorous curriculum in reading, math, science, and social studies prepares students for future academic success while integrating biblical truth in every subject.",
      },
      {
        icon: Users,
        title: "Faith Formation",
        description:
          "Daily Bible instruction, chapel services, and scripture memory help young hearts fall in love with Jesus and establish a foundation of faith.",
      },
      {
        icon: Sparkles,
        title: "Creative Learning",
        description:
          "Art, music, physical education, and hands-on activities engage young minds and help students discover their God-given talents and interests.",
      },
    ],
  },

  curriculum: {
    heading: "Curriculum Highlights",
    categories: [
      {
        title: "Core Subjects",
        items: [
          "Language Arts & Reading",
          "Mathematics",
          "Science & Discovery",
          "Social Studies",
          "Bible & Character Education",
        ],
      },
      {
        title: "Enrichment",
        items: [
          "Music & Worship",
          "Art & Creativity",
          "Physical Education",
          "Technology & STEM",
          "Library & Research Skills",
        ],
      },
      {
        title: "Spiritual Growth",
        items: [
          "Daily Bible Instruction",
          "Weekly Chapel Services",
          "Scripture Memory",
          "Prayer & Devotions",
          "Service & Missions Focus",
        ],
      },
    ],
  },

  additionalSection: {
    heading: "A Day in Elementary",
    content:
      "Each day begins with morning assembly and prayer, followed by core academic instruction in the morning when young minds are most alert. After lunch and recess, students engage in enrichment activities like art, music, PE, and STEM. The day includes chapel once a week, regular scripture memory practice, and opportunities for hands-on learning. Our balanced schedule provides structure while allowing time for exploration, creativity, and play—essential elements of childhood development.",
  },

  cta: {
    heading: "Give Your Child a Strong Start",
    description:
      "Discover how our elementary program can nurture your child's faith, character, and love for learning.",
  },
};

// Junior High School Data
export const jrHighData: SchoolPageData = {
  hero: {
    title: "Junior High",
    subtitle: "Navigating Adolescence with Purpose",
    grades: "Grades 6-8 • Ages 11-14",
    videoSrc: "/videos/jrhigh_compressed.mp4",
    posterSrc: "/videos/jrhigh-poster.jpg",
  },

  overview: {
    heading: "Growing in Faith, Character, and Knowledge",
    content:
      "Junior high students face unique challenges as they grow into young adults. Our program provides strong academic rigor, meaningful mentorship, and a supportive community where students discover their identity in Christ while developing the skills and character needed for high school and beyond.",
  },

  features: {
    heading: "Junior High Distinctives",
    subtitle: "Supporting students through critical years",
    items: [
      {
        icon: Brain,
        title: "Academic Challenge",
        description:
          "Rigorous college-prep curriculum with honors options prepares students for high school success. Advanced coursework in core subjects builds critical thinking and study skills.",
      },
      {
        icon: Compass,
        title: "Identity Formation",
        description:
          "Biblical worldview instruction helps students understand who they are in Christ. Daily chapel, small group discussions, and mentorship guide spiritual growth during these formative years.",
      },
      {
        icon: Shield,
        title: "Safe Community",
        description:
          "A supportive environment where students can ask questions, make mistakes, and grow. Strong anti-bullying culture and caring teachers create a place where every student belongs.",
      },
      {
        icon: Rocket,
        title: "Leadership Development",
        description:
          "Student government, ministry teams, and service projects help students discover their gifts and learn to lead with integrity and servant hearts.",
      },
    ],
  },

  curriculum: {
    heading: "Curriculum Overview",
    categories: [
      {
        title: "Core Academics",
        items: [
          "Advanced Language Arts",
          "Pre-Algebra & Algebra I",
          "Life Science & Earth Science",
          "World History & Geography",
          "Bible & Apologetics",
        ],
      },
      {
        title: "Electives & Enrichment",
        items: [
          "Digital Arts & Technology",
          "Band & Worship Arts",
          "Physical Education & Sports",
          "Leadership & Communication",
          "Robotics & STEM",
        ],
      },
      {
        title: "Character & Faith",
        items: [
          "Biblical Worldview Training",
          "Chapel & Worship",
          "Small Group Discipleship",
          "Service & Missions",
          "Mentorship Programs",
        ],
      },
    ],
  },

  cta: {
    heading: "Help Your Student Thrive",
    description:
      "See how our junior high program equips students to navigate these critical years with confidence, character, and faith.",
  },
};

// High School Data
export const highSchoolData: SchoolPageData = {
  hero: {
    title: "High School",
    subtitle: "Preparing for College and Beyond",
    grades: "Grades 9-12 • Ages 14-18",
    videoSrc: "/videos/high_compressed.mp4",
    posterSrc: "/videos/high-poster.jpg",
  },

  overview: {
    heading: "Excellence in Academics, Faith, and Leadership",
    content:
      "Our high school program challenges students with college-prep coursework while equipping them with a biblical worldview. Students graduate ready to excel academically and lead with integrity in whatever path God calls them to—whether college, career, military, or ministry.",
  },

  features: {
    heading: "High School Distinctives",
    subtitle: "Preparing warriors for their next chapter",
    items: [
      {
        icon: GraduationCap,
        title: "College Preparation",
        description:
          "Rigorous AP and honors courses, SAT/ACT prep, college counseling, and partnerships with universities like GCU ensure students are ready for higher education.",
      },
      {
        icon: Target,
        title: "Career Pathways",
        description:
          "JTED career and technical education programs, internships, and career fairs help students explore vocational paths and gain real-world experience.",
      },
      {
        icon: Globe,
        title: "Biblical Worldview",
        description:
          "Apologetics, theology, and worldview training equip students to defend their faith and engage culture with wisdom, grace, and truth.",
      },
      {
        icon: Trophy,
        title: "Leadership Excellence",
        description:
          "Student government, National Honor Society, worship leadership, and service projects develop character and prepare students to lead with integrity.",
      },
    ],
  },

  curriculum: {
    heading: "Rigorous Academics",
    categories: [
      {
        title: "Core Courses",
        items: [
          "Advanced English & Literature",
          "Algebra II, Geometry, Pre-Calc",
          "Biology, Chemistry, Physics",
          "World History, US History, Gov't",
          "Theology & Apologetics",
        ],
      },
      {
        title: "Advanced Placement",
        items: [
          "AP English Language & Comp",
          "AP Calculus AB/BC",
          "AP Biology & Chemistry",
          "AP US History",
          "Honors courses available",
        ],
      },
      {
        title: "Electives & Enrichment",
        items: [
          "Fine Arts & Digital Media",
          "Business & Economics",
          "JTED Career Programs",
          "Spanish & Foreign Language",
          "Computer Science & Tech",
        ],
      },
    ],
  },

  cta: {
    heading: "Prepare for Your Future",
    description:
      "Discover how our high school program equips students with the academics, character, and faith needed to thrive in college and beyond.",
  },
};

// Export all school data
export const schoolData = {
  elementary: elementaryData,
  jrHigh: jrHighData,
  highSchool: highSchoolData,
} as const;

// Helper type for school names
export type SchoolName = keyof typeof schoolData;
