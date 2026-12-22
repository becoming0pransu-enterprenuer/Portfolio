export interface FeaturedProject {
  number: string;
  id: string;
  category: string;
  title: string;
  status: string;
  description: string;
  tech: string[];
  mockupType: "moveon" | "kavach" | "datascience";
  href?: string;
}

export interface MoreWorkItem {
  id: string;
  badge: string;
  badgeTone: "blue" | "green" | "ember" | "neutral";
  org: string;
  title: string;
  description: string;
  year: string;
  href?: string;
  glowHue: number;
}

export interface TimelineEntry {
  heading: string;
  role: string;
  period: string;
  items: {
    title: string;
    detail: string;
    meta?: string;
    href?: string;
  }[];
}

export const SITE = {
  brandLeft: "PRANSU",
  brandRight: "BUILDS",
  ownerName: "Pransu Mishra",
  availability: "Open to Internships",
  designation: "Computer Science Student · AI/ML Enthusiast",
  location: "Kalyan, Maharashtra, India",
  locationShort: "Kalyan, Maharashtra, India · Open to remote",
  seoTitle: "Pransu Mishra | Computer Science Student & Aspiring AI/ML Engineer",
  seoDescription:
    "Explore Pransu Mishra's portfolio featuring software development, artificial intelligence, machine learning, data science, and real-world technology projects.",
  siteUrl: "https://pransu-mishra.runs-on.dev",
  email: "becoming0pransu@gmail.com",
  avatar: "/pransu.jpg",
};

export const NAV_LINKS = [
  { index: "01", label: "Work", href: "#work" },
  { index: "02", label: "About", href: "#about" },
  { index: "03", label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS = [
  { label: "Email", handle: "becoming0pransu@gmail.com", href: "mailto:becoming0pransu@gmail.com", external: false },
  { label: "LinkedIn", handle: "in/pransu-mishra-b663873b7", href: "https://www.linkedin.com/in/pransu-mishra-b663873b7", external: true },
  { label: "GitHub", handle: "github.com/becoming0pransu-enterprenuer", href: "https://github.com/becoming0pransu-enterprenuer", external: true },
  { label: "Instagram", handle: "@whyalways.pransu", href: "https://www.instagram.com/whyalways.pransu/", external: true },
  { label: "X", handle: "@becoming_pransu", href: "https://x.com/becoming_pransu", external: true },
  { label: "Medium", handle: "@becoming0pransu", href: "https://medium.com/@becoming0pransu", external: true },
];

export const HERO = {
  line1: "Building ideas.",
  line2Prefix: "That move technology ",
  line2Accent: "forward.",
  description:
    "I'm Pransu, a Computer Science student passionate about Artificial Intelligence, Machine Learning, and building meaningful digital products. I enjoy turning complex problems into practical solutions through code, creativity, and continuous learning.",
  primaryCta: { label: "Explore Work", href: "#work" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
};

export const TECH_MARQUEE = [
  "Python",
  "SQL",
  "Machine Learning",
  "Artificial Intelligence",
  "Flutter",
  "Supabase",
  "Generative AI",
  "Data Science",
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    number: "01",
    id: "moveon",
    category: "Mobility Tech / Ride-Hailing Platform",
    title: "MOVEON",
    status: "In Development",
    description:
      "Building an India-focused bike-taxi ride-hailing platform designed to connect riders and drivers through a smooth, accessible, and reliable experience. The project focuses on solving local mobility challenges with a modern digital ecosystem.",
    tech: ["Flutter", "Dart", "Supabase"],
    mockupType: "moveon",
    href: "https://aqua-commute.vercel.app/",
  },
  {
    number: "02",
    id: "project-kavach",
    category: "Smart Hardware / AI & IoT",
    title: "PROJECT KAVACH",
    status: "Prototype Development",
    description:
      "An Indian-made smart helmet concept designed to improve two-wheeler safety through intelligent safety monitoring, emergency assistance, health monitoring, and rider comfort features.",
    tech: ["ESP32", "IoT", "Embedded Systems", "Bluetooth Low Energy", "Sensors"],
    mockupType: "kavach",
  },
  {
    number: "03",
    id: "data-science-projects",
    category: "Data Analytics / Machine Learning",
    title: "DATA SCIENCE PROJECTS",
    status: "Learning and Building",
    description:
      "Practical experiments involving data analysis, statistical exploration, machine learning, and extracting meaningful insights from real-world datasets.",
    tech: ["Python", "SQL", "Pandas", "Machine Learning"],
    mockupType: "datascience",
  },
];

export const SKILLS_MARQUEE = [
  "Python",
  "SQL",
  "Data Analysis",
  "Machine Learning",
  "Artificial Intelligence",
  "Generative AI",
  "Problem Solving",
  "Flutter",
  "Git & GitHub",
];

export const MORE_WORK: MoreWorkItem[] = [
  {
    id: "campus-connect",
    badge: "EdTech",
    badgeTone: "blue",
    org: "Co-Founder",
    title: "Campus Connect",
    description:
      "A unified campus platform bringing attendance, academics, student engagement, digital IDs, and college administration into one app.",
    year: "Live",
    href: "https://campusconnect.indevs.in/",
    glowHue: 215,
  },
  {
    id: "ethical-ai-paper",
    badge: "Research",
    badgeTone: "ember",
    org: "JRD · Vol. 18",
    title: "Ethical AI Through Indian Knowledge Systems",
    description:
      "Conceptual study mapping Dharma, Ahimsa, Satya, Karma, and Lokasangraha to modern AI governance and ethics challenges.",
    year: "2026",
    href: "https://doi.org/10.5281/zenodo.21503287",
    glowHue: 18,
  },
  {
    id: "aquacommute-preview",
    badge: "Mobility",
    badgeTone: "green",
    org: "Web Preview",
    title: "AquaCommute / MoveON Concept",
    description:
      "Verified corporate carpooling and daily office-commute concept for the Mumbai Metropolitan Region with identity and OTP flows.",
    year: "2026",
    href: "https://aqua-commute.vercel.app/",
    glowHue: 152,
  },
  {
    id: "utkarsha-newsletter",
    badge: "Editorial",
    badgeTone: "neutral",
    org: "UTKARSHA",
    title: "College Magazines & E-Newsletter",
    description:
      "Designed institutional templates, flyers, reports, and digital communication materials for campus events and newsletters.",
    year: "2025",
    glowHue: 34,
  },
  {
    id: "cyber-drishti",
    badge: "Community",
    badgeTone: "blue",
    org: "Cyber Drishti",
    title: "Cyber Awareness Initiative",
    description:
      "Inter-collegiate cyber awareness and digital literacy outreach activities focused on practical online safety.",
    year: "2025",
    glowHue: 240,
  },
];

export const APPROACH = {
  eyebrow: "APPROACH",
  quote:
    "I believe technology becomes meaningful when it solves something real. My approach is simple: stay curious, understand the problem, experiment with ideas, and build solutions that make a difference.",
  subHeading: "A LITTLE ABOUT HOW I BUILD.",
  bio: "I'm pursuing my B.Sc. in Computer Science at B. K. Birla Night College, Kalyan, Maharashtra. Most of my time goes into learning Python, SQL, AI/ML fundamentals, data analysis, and shipping hands-on experiments—from smart hardware prototypes to student platforms—while staying grounded in curiosity and practical engineering.",
};

export const TIMELINE: TimelineEntry[] = [
  {
    heading: "B. K. Birla Night College, Kalyan",
    role: "B.Sc. Computer Science · University of Mumbai",
    period: "Currently pursuing",
    items: [
      {
        title: "Core Academic Focus",
        detail:
          "Computer Science fundamentals, programming, database management, data analysis, and applied problem solving.",
        meta: "Maharashtra",
      },
      {
        title: "FY B.Sc. CS Student Intern",
        detail:
          "Completed a structured 120-hour internship (4 academic credits) contributing to UTKARSHA E-Newsletter, Campus Connect, college website management, and Cyber Drishti Cell.",
        meta: "Jul 2025 – Feb 2026",
      },
    ],
  },
  {
    heading: "Technical Learning Journey",
    role: "Self-directed & Hands-on Building",
    period: "Ongoing",
    items: [
      {
        title: "AI / ML & Data Science Foundations",
        detail:
          "Exploring Python, SQL, Pandas, exploratory data analysis, statistical reasoning, Generative AI, and Large Language Models through small practical experiments.",
        meta: "Active",
      },
      {
        title: "Product & Hardware Prototyping",
        detail:
          "Building MoveON (Flutter, Dart, Supabase) and prototyping Project Kavach (ESP32, BLE, embedded sensors) to connect software ideas with real-world problems.",
        meta: "Building",
      },
    ],
  },
  {
    heading: "Certifications & Research",
    role: "Verifiable Learning Credentials",
    period: "2026",
    items: [
      {
        title: "Claude 101 — Anthropic (Claude Academy)",
        detail:
          "Foundational course on clear prompt writing, research, analysis, and reliable workflows with generative AI tools.",
        meta: "Course",
        href: "https://academy.claude.com/verify/e9905572511aa695da1ac7702698f2be",
      },
      {
        title: "Data Analytics Job Simulation — Deloitte Australia (Forage)",
        detail:
          "Virtual simulation covering data analysis, dashboard presentation with Tableau, and Excel classification tasks.",
        meta: "Simulation",
        href: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6b276d6360c081e7818e140b_1797763842636_completion_certificate.pdf",
      },
      {
        title: "Journal of Research and Development (Vol. 18, Issue 4)",
        detail:
          "Co-authored 'Ethical Artificial Intelligence Through Indian Knowledge Systems: A Conceptual Study' (pp. 174-181, ISSN 2230-9578).",
        meta: "30 Apr 2026",
        href: "https://doi.org/10.5281/zenodo.21503287",
      },
    ],
  },
];

export const CONTACT = {
  eyebrow: "GET IN TOUCH",
  headingLine1: "Have an ",
  headingAccent: "idea",
  headingLine2: "worth building?",
  description:
    "I'm always interested in learning, collaborating, and working on meaningful technology projects. Let's connect and build something impactful.",
};
