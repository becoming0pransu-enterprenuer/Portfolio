export interface NavItem {
  id: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutCard {
  title: string;
  description: string;
  icon: "code" | "cpu" | "users";
}

export interface TimelineItem {
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tech: string[];
  featured?: boolean;
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const siteConfig = {
  brand: "PRANSU",
  title: "Pransu Mishra | Software Developer, IoT Innovator & Entrepreneur",
  description:
    "Pransu Mishra is a full-stack Software Developer and IoT Innovator from Mumbai, India, building KAVYNX Smart Helmet and impactful web & hardware tech.",
  keywords: [
    "Pransu Mishra",
    "Pransu Mishra portfolio",
    "Pransu Mishra developer",
    "KAVYNX Smart Helmet",
    "Software Developer Mumbai",
    "IoT Innovator",
    "Full Stack Developer",
  ],
  url: "https://pransu-mishra.vercel.app",
  statusText: "Open to opportunities",
  footerText: "© Pransu Mishra",
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "leadership", label: "Leadership" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const heroData = {
  greeting: "Hello, I'm",
  firstName: "Pransu",
  lastName: "Mishra",
  roles: [
    "Software Developer",
    "Industry-ready IoT Innovator",
    "Entrepreneur",
    "Student Leader",
  ],
  lead: "Pransu Mishra is a developer and innovator from Mumbai. Building KAVYNX and impactful technology products at the meeting point of software, hardware and design.",
  primaryCta: { label: "Explore My Work", href: "#projects" },
  secondaryCta: { label: "Let's Talk", href: "#contact" },
  stats: [
    { value: "5", label: "Projects" },
    { value: "4", label: "Communities Led" },
    { value: "IoT + AI", label: "Focus" },
  ] satisfies StatItem[],
  avatar: {
    initials: "PM",
    src: "/pransu.jpg",
    alt: "Pransu Mishra, software developer and IoT innovator",
    width: 1106,
    height: 1420,
  },
};

export const aboutData = {
  tag: "About",
  heading: "Code, circuits and community.",
  cards: [
    {
      title: "Developer",
      description:
        "Passionate about full-stack development, UI/UX and modern web experiences.",
      icon: "code",
    },
    {
      title: "IoT Innovator",
      description:
        "Creator of KAVYNX Smart Helmet with accident detection and emergency response features.",
      icon: "cpu",
    },
    {
      title: "Leader",
      description:
        "Worked with UTKARSHA, Cyber Drishti, NSS, Entrepreneurship Cell and student initiatives.",
      icon: "users",
    },
  ] satisfies AboutCard[],
};

export const leadershipData = {
  tag: "Leadership",
  heading: "Communities & initiatives.",
  items: [
    {
      organization: "UTKARSHA",
      role: "Student Leadership & Event Operations",
      period: "College Fest & Cultural Tech",
      description:
        "Led student teams, coordinated flagship campus events, and drove design and technical execution.",
    },
    {
      organization: "Cyber Drishti",
      role: "Cyber Awareness Lead",
      period: "Community Outreach",
      description:
        "Spearheaded cyber safety workshops, digital hygiene campaigns, and student community outreach.",
    },
    {
      organization: "NSS",
      role: "National Service Scheme Volunteer",
      period: "Social Impact",
      description:
        "Contributed to civic drives, community welfare programs, and grassroots awareness initiatives.",
    },
    {
      organization: "Entrepreneurship Cell",
      role: "Startup & Innovation Member",
      period: "Venture Building",
      description:
        "Fostered student entrepreneurship, product ideation, and early-stage startup mentoring on campus.",
    },
  ] satisfies TimelineItem[],
};

export const projectsData = {
  tag: "Projects",
  heading: "Selected work.",
  items: [
    {
      id: "kavynx-smart-helmet",
      title: "KAVYNX Smart Helmet",
      description:
        "AI + IoT safety helmet with accident detection, SOS, BLE communication and rider monitoring.",
      icon: "🪖",
      tech: ["ESP32", "BLE", "IoT", "AI", "Firebase"],
      featured: true,
      github: "",
      demo: "",
    },
    {
      id: "campus-connect",
      title: "Campus Connect",
      description:
        "College platform connecting students, clubs and announcements.",
      icon: "🎓",
      tech: ["Next.js", "React", "Tailwind CSS", "Firebase"],
      github: "",
      demo: "",
    },
    {
      id: "moveon",
      title: "MoveON",
      description:
        "Indian ride-hailing startup focused on reliable, commuter-first urban mobility and clean rider experience.",
      icon: "🚕",
      tech: ["React", "Next.js", "UI/UX", "Maps"],
      github: "",
      demo: "",
    },
    {
      id: "magazine-design",
      title: "Magazine Design",
      description:
        "Designed professional college magazines, reports and event branding.",
      icon: "🎨",
      tech: ["Figma", "UI/UX", "Editorial", "Branding"],
      github: "",
      demo: "",
    },
    {
      id: "cyber-drishti",
      title: "Cyber Drishti",
      description:
        "Cyber awareness initiative and community outreach.",
      icon: "🛡️",
      tech: ["Security", "Community", "Outreach", "Web"],
      github: "",
      demo: "",
    },
  ] satisfies ProjectItem[],
};

export const skillsData = {
  tag: "Skills",
  heading: "Tools & technologies.",
  groups: [
    {
      category: "Frontend",
      items: ["JavaScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Languages",
      items: ["Python", "C/C++", "JavaScript"],
    },
    {
      category: "Hardware & Backend",
      items: ["ESP32", "Firebase"],
    },
    {
      category: "Design",
      items: ["Figma", "UI/UX"],
    },
  ] satisfies SkillGroup[],
};

export const contactData = {
  tag: "Contact",
  heading: "Let's build something great",
  subtext:
    "Reach out to Pransu Mishra — open for internships, collaborations and startup opportunities.",
  email: "hello@pransumishra.dev",
  linkedin: "https://linkedin.com/in/pransu-mishra-b663873b7",
  /** Add your GitHub profile URL or Resume PDF URL below to automatically render those buttons */
  github: "",
  resumeUrl: "",
};
