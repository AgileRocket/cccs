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
  Blocks,
  Layers,
  RefreshCw,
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

export interface PhilosophyItem {
  icon: LucideIcon;
  title: string;
  description: string;
  details?: string[];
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

  // Curriculum Philosophy Section
  philosophy?: {
    heading: string;
    items: PhilosophyItem[];
  };

  // Curriculum Section
  curriculum: {
    heading: string;
    categories: CurriculumCategory[];
  };

  // Spiritual Life Section
  spiritualLife?: {
    content: string;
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
  },

  overview: {
    heading: "Where Learning Comes Alive",
    content:
      "Our elementary program creates a nurturing environment where young students develop strong academic skills while growing in their relationship with Christ. Through engaging, hands-on learning experiences, we lay the groundwork for lifelong success in faith, character, and scholarship.",
  },

  philosophy: {
    heading: "CCS Curriculum Features a Traditional,\nWell-Balanced Core of Essential Subjects",
    items: [
      {
        icon: Blocks,
        title: "Building",
        description: "Building Blocks of Proverbs",
        details: ["Knowledge", "Understanding", "Wisdom"],
      },
      {
        icon: Layers,
        title: "Stacking",
        description:
          "All subjects are presented cumulatively, with each lesson building upon previously acquired knowledge and understanding.",
      },
      {
        icon: RefreshCw,
        title: "Repetition",
        description:
          "Memorization, drills, repetition, and comprehension are emphasized in the lower grades.",
      },
    ],
  },

  features: {
    heading: "Elementary Distinctives",
    subtitle: "What makes our elementary program special",
    items: [
      {
        icon: BookOpen,
        title: "Cumulative Learning",
        description:
          "Ensure that each subject builds upon previously acquired knowledge, allowing students to develop a deeper understanding over time. This method aligns with the educational principles of knowledge, understanding, and wisdom from Proverbs.",
      },
      {
        icon: Target,
        title: "Emphasis on Core Subjects",
        description:
          "Provide a well-rounded education, focusing on essential subjects like Bible, English, Math, Reading, Science, and History, ensuring students receive well rounded education.",
      },
      {
        icon: BookOpen,
        title: "Focus on Phonics and Reading",
        description:
          "Teach phonics and reading with an emphasis on phonemic recognition, blending, fluency, and comprehension through Abeka, advancing to the Accelerated Reading program in older grades.",
      },
      {
        icon: Heart,
        title: "Structured Writing and Grammar",
        description:
          "Guide students in developing their writing and grammar skills using structured curricula like Simplify Writing and Excellence in Writing, focusing on sentence structure, parts of speech, and creative expression.",
      },
      {
        icon: Brain,
        title: "Mathematics Mastery",
        description:
          "Use Abeka Math across multiple grade levels to build a solid foundation in number sense, operations, problem-solving, and other mathematical concepts, ensuring students grasp key skills like fractions, decimals, and algebraic functions.",
      },
      {
        icon: Shield,
        title: "Biblical Knowledge and Application",
        description:
          "Teach Bible principles through the Word of God and Deep Roots Bible curricula, helping students understand and apply biblical truths while developing strong character rooted in God's Word.",
      },
      {
        icon: Sparkles,
        title: "Science Exploration",
        description:
          "Guide students in discovering God's creation through science curricula like Purposeful Design and Bob Jones, covering topics from ecosystems to the human body, and integrating Biblical truth in all areas.",
      },
      {
        icon: BookOpen,
        title: "Development of Reading Comprehension",
        description:
          "Foster reading comprehension by studying classic literature, historical figures, and stories from our amazing library on campus",
      },
      {
        icon: Users,
        title: "Well Rounded Students",
        description:
          "Provide a well rounded education by incorporating Special classes like Music, Art, Physical Education, Computers, American Sign Language, and Spanish.",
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

  spiritualLife: {
    content:
      "At CCS, spiritual growth is woven into every day. Each morning begins with chapel—a time of student-led prayer, praise, and worship where our mission to love God, love people, and love out loud comes to life. In Bible classes, children learn foundational truths from God's Word through engaging stories, memory verses, and hands-on activities, building a lifelong relationship with Jesus. Through Love Out Loud projects, students serve their community and share God's love through hands-on outreach, learning the joy of giving and living out their faith in meaningful ways.",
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

  welcome: {
    videoSrc: "/videos/jrhigh_compressed.mp4",
    posterSrc: "/videos/jrhigh-poster.jpg",
    paragraphs: [
      "Welcome to CCCS Junior High, where we partner with families to guide students through the critical adolescent years with purpose and faith. During these formative years, students face unique challenges as they grow into young adults, and our mission is to provide a supportive community where they can discover their identity in Christ while developing strong character and academic excellence.",
      "Our program combines rigorous academics with meaningful mentorship, creating an environment where students can ask questions, explore their faith, and develop the skills needed for high school and beyond. Through daily chapel, small group discipleship, and service opportunities, we help students navigate these years with confidence, grounded in biblical truth and surrounded by caring teachers and peers who encourage their growth.",
    ],
  },

  goals: {
    items: [
      { text: "Identity in Christ" },
      { text: "Academic Excellence" },
      { text: "Character Development" },
      { text: "Spiritual Growth" },
      { text: "Leadership Skills" },
      { text: "Critical Thinking" },
      { text: "Service & Compassion" },
      { text: "Biblical Worldview" },
    ],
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

  spiritualLife: {
    content:
      "Spiritual life in junior high is about helping students own their faith during a critical developmental stage. Daily chapel services provide a space for worship, biblical teaching, and student-led ministry. Small group discipleship connects students with mentors who guide them through questions about faith, identity, and purpose. Through mission trips, service projects, and leadership opportunities, students learn to live out their faith authentically and develop a biblical worldview that will carry them through high school and beyond.",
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

  welcome: {
    videoSrc: "/videos/high_compressed.mp4",
    posterSrc: "/videos/high-poster.jpg",
    paragraphs: [
      "Welcome to CCCS High School, where we prepare students for their next chapter with academic excellence, spiritual depth, and leadership development. Our college-prep program challenges students with rigorous coursework, AP classes, and real-world experiences while equipping them with a biblical worldview that will guide them throughout life.",
      "Whether students are called to college, career, military, or ministry, our goal is to graduate warriors who are academically prepared, spiritually grounded, and ready to lead with integrity. Through partnerships with universities like GCU, JTED career programs, college counseling, and mission opportunities, we provide pathways for success in whatever God calls them to pursue.",
    ],
  },

  goals: {
    items: [
      { text: "College Readiness" },
      { text: "Biblical Worldview" },
      { text: "Leadership Excellence" },
      { text: "Career Preparation" },
      { text: "Spiritual Maturity" },
      { text: "Critical Thinking" },
      { text: "Servant Leadership" },
      { text: "Global Perspective" },
    ],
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

  spiritualLife: {
    content:
      "High school is where faith becomes deeply personal and students learn to defend what they believe. Through apologetics classes, theology courses, and worldview training, students develop a robust biblical foundation that prepares them to engage culture with wisdom and grace. Weekly chapel, student-led worship teams, and mission trips provide opportunities to lead, serve, and share their faith. Whether in the classroom, on the mission field, or in daily interactions, our high school students are equipped to be salt and light in whatever sphere God calls them to.",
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
