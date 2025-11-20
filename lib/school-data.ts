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
  Presentation,
  Hand,
  Flag,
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
      "At CCCS, our middle school program is dedicated to helping young men and women grow stronger in their walk with Christ. These transformative years are an essential time to nurture biblical wisdom, Christlike character, and godly friendships. By partnering with families, we provide a safe and supportive environment where students are encouraged to sharpen one another in their faith and deepen their relationship with Jesus.",
      "Through accountability, discipleship, and positive peer influence, we prepare middle schoolers to stand firm in their beliefs while becoming leaders who reflect the love and teachings of Christ. Together, we equip them to navigate the challenges of adolescence with confidence and faith.",
    ],
  },

  goals: {
    items: [
      { text: "Christlike Character" },
      { text: "Spiritual Strength" },
      { text: "Biblical Wisdom" },
      { text: "Godly Friendships" },
      { text: "Accountability" },
      { text: "Faith in Action" },
      { text: "Positive Influence" },
      { text: "Iron Sharpening Iron" },
    ],
  },

  overview: {
    heading: "Growing in Faith, Character, and Knowledge",
    content:
      "Junior high students face unique challenges as they grow into young adults. Our program provides strong academic rigor, meaningful mentorship, and a supportive community where students discover their identity in Christ while developing the skills and character needed for high school and beyond.",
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
        icon: Brain,
        title: "Thinking",
        description:
          "Critical thinking, application, and analysis are stressed during the Junior High school years.",
      },
    ],
  },

  features: {
    heading: "Junior High Distinctives",
    subtitle: "Supporting students through critical years",
    items: [
      {
        icon: BookOpen,
        title: "Spiritual Growth through Bible Study",
        description:
          "Provide a biblical foundation through Bible studies like Deep Roots and the Search for Significance, helping students apply God's wisdom to their daily lives and decisions. Encourage students to internalize and live out biblical principles.",
      },
      {
        icon: BookOpen,
        title: "Mastery of English Grammar and Writing",
        description:
          "Develop a deep understanding of grammar using, Excellence in Writing. Focus on sentence structure, parts of speech, punctuation, and advanced writing skills such as note-taking, outlining, formal essays, and critiques.",
      },
      {
        icon: BookOpen,
        title: "Literature Engagement",
        description:
          "Cultivate literary skills through reading and studying novels like The Hobbit, Johnny Tremain, and For God and His People. Students will analyze themes, character development, and moral lessons in literature while making connections to their Christian faith.",
      },
      {
        icon: Globe,
        title: "Understanding World History & Foundations of Modern Civilization",
        description:
          "Build a comprehensive understanding of world history through World Studies and The American Republic. Encourage students to understand historical events and their significance while appreciating God's hand in history and culture.",
      },
      {
        icon: Brain,
        title: "Application of Mathematical Concepts",
        description:
          "Strengthen mathematical skills through courses like Saxon 8/7 and PreAlgebra, focusing on concepts such as problem-solving, equations, functions, graphing, and geometry. Help students develop the critical thinking required for more advanced math concepts.",
      },
      {
        icon: Sparkles,
        title: "Scientific Inquiry and Biblical Worldview",
        description:
          "Explore the wonders of God's creation through Life Science and Earth and Space Science, covering topics like cell biology, human anatomy, ecosystems, and the universe. Provide a biblical context for understanding scientific concepts, from genetics to the solar system.",
      },
      {
        icon: BookOpen,
        title: "Develop Writing and Research Skills",
        description:
          "Foster research skills and the ability to write coherently and persuasively. Students will summarize, research, and write in multiple formats, including creative and formal essays, improving both their analytical and writing abilities.",
      },
      {
        icon: Users,
        title: "Personal and Academic Responsibility",
        description:
          "Teach students to become responsible individuals who make informed decisions and understand the value of hard work and integrity. Foster personal growth through greater academic independence, critical thought, and self-reflection in their spiritual and academic journeys.",
      },
      {
        icon: Blocks,
        title: "Cumulative Learning",
        description:
          "Ensure that each subject builds upon previously acquired knowledge, allowing students to develop a deeper understanding over time. This method aligns with the educational principles of knowledge, understanding, and wisdom from Proverbs.",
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
      "Junior high students grow spiritually through morning chapel worship led by staff and peers, building community and focusing hearts on Christ. Bible classes encourage exploration of Scripture and application of biblical truths, building a strong foundation for spiritual growth. Retreat days provide opportunities to deepen relationships with God and bond with classmates through worship, reflection, and fun activities. Love Out Loud projects teach compassion as students live out their faith through service that blesses the community. Class trips blend learning and faith, offering experiences that help students explore, grow spiritually, and build deeper friendships in meaningful ways.",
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
      "Welcome to Calvary Chapel High School! Everything we do revolves around our relationship with Christ, relationships with others, and ministry to those within our community and beyond.",
    ],
  },

  goals: {
    items: [
      { text: "Class Environment" },
      { text: "Electives & Specials" },
      { text: "Extra Curricular" },
      { text: "Spiritual Component" },
      { text: "Community" },
      { text: "Outcomes" },
      { text: "Safety & Security" },
      { text: "CRT & False Teachings" },
      { text: "Statement of Faith" },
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
        icon: Presentation,
        title: "Class Environment",
        description:
          "Small, focused classrooms that foster individualized attention and academic growth.",
      },
      {
        icon: Rocket,
        title: "Electives & Specials",
        description:
          "Diverse opportunities in arts, technology, and other areas to enrich learning beyond core subjects.",
      },
      {
        icon: Trophy,
        title: "Extra Curricular",
        description:
          "Activities and clubs that build skills, character, and community through sports, arts, and service.",
      },
      {
        icon: Sparkles,
        title: "Spiritual Component",
        description:
          "A Christ-centered foundation integrated into academics, activities, and personal development.",
      },
      {
        icon: Users,
        title: "Community",
        description:
          "A supportive and close-knit environment built on shared faith and values.",
      },
      {
        icon: Flag,
        title: "Outcomes",
        description:
          "Graduates equipped with the knowledge, faith, and skills to excel in college, career, and life.",
      },
      {
        icon: Shield,
        title: "Safety & Security",
        description:
          "A secure, well-monitored campus ensuring a safe and welcoming environment for all students.",
      },
      {
        icon: Hand,
        title: "CRT & False Teachings",
        description:
          "Education focused on biblical truth, avoiding worldly ideologies that conflict with scripture.",
      },
      {
        icon: Heart,
        title: "Statement of Faith",
        description:
          "A clear declaration of the school's unwavering commitment to biblical principles and teachings.",
      },
    ],
  },

  curriculum: {
    heading: "College & Career Readiness",
    categories: [
      {
        title: "Core Academics",
        items: [
          "English (4 credits)",
          "Math (4 credits)",
          "Science (3 credits)",
          "Social Studies (3 credits)",
          "Bible (4 credits)",
        ],
      },
      {
        title: "College Pathways",
        items: [
          "AZ HS Diploma Requirements",
          "AZBOR College Competencies",
          "CCHS Graduation Standards",
          "State University Admissions",
          "Scholarship Opportunities",
        ],
      },
      {
        title: "Career & Technical Ed",
        items: [
          "Fine Arts & Career Electives",
          "JTED Programs",
          "Foreign Language (2 credits)",
          "Economics & American Gov't",
          "Senior Project & Electives",
        ],
      },
    ],
  },

  spiritualLife: {
    content:
      "Every day begins with student-led worship and devotions, followed by Bible class where students study God's Word verse-by-verse. Throughout the year, students participate in quarterly retreats that include hikes, Christian University visits, and Day Camp for solid Biblical teaching. Each quarter also features worship nights where the community gathers for fellowship, praise, and time in God's Word. Students engage in week-long mission trips to share the Gospel and serve communities in need, as well as local outreach to help in times of crisis.",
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
