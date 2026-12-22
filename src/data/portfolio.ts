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
  icon: "code" | "cpu" | "users" | "book";
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period?: string;
  location?: string;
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
  role?: string;
  status?: string;
  liveName?: string;
  description: string;
  icon: string;
  tech: string[];
  stack?: string[];
  featured?: boolean;
  liveUrl?: string;
  github?: string;
  demo?: string;
}

export interface PublicationItem {
  title: string;
  authors: string[];
  venue: string;
  issn: string;
  volume: string;
  issue: string;
  pages: string;
  publishedDate: string;
  publishedDisplay: string;
  doi: string;
  doiUrl: string;
  recordUrl: string;
  pdfUrl: string;
  affiliation: string;
  type: string;
  access: string;
  description: string;
  keywords: string[];
  orcid?: string;
  googleScholar?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  type: string;
  description: string;
  skills: string[];
  credentialUrl: string;
  icon: "award" | "badge";
}

export const siteConfig = {
  brand: "PRANSU",
  title: "Pransu Mishra | Co-Founder of Campus Connect & Developer",
  description:
    "Pransu Mishra — Co-Founder of Campus Connect, Software Developer, Researcher & IoT Innovator from Mumbai, building KAVYNX Smart Helmet and EdTech apps.",
  keywords: [
    "Pransu Mishra",
    "Pransu Bharat Mishra",
    "Campus Connect Co-Founder",
    "Pransu Mishra portfolio",
    "Pransu Mishra developer",
    "Pransu Mishra researcher",
    "Pransu Mishra Mumbai",
    "KAVYNX Smart Helmet",
    "Ethical AI Indian Knowledge Systems",
    "B. K. Birla Night College Kalyan",
    "Software Developer Mumbai",
    "IoT Innovator",
  ],
  url: "https://pransu-mishra-portfolio.vercel.app",
  statusText: "Open to opportunities",
  footerText: "© Pransu Mishra",
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const heroData = {
  greeting: "Hello, I'm",
  firstName: "Pransu",
  lastName: "Mishra",
  roles: [
    "Software Developer",
    "IoT Innovator",
    "Researcher",
    "Co-Founder",
    "Entrepreneur",
    "Student Leader",
  ],
  lead: "Pransu Mishra is Co-Founder of Campus Connect, a Software Developer, Researcher, and IoT Innovator from Mumbai, Maharashtra, India. Building KAVYNX Smart Helmet and ethical AI research.",
  primaryCta: { label: "Explore My Work", href: "#projects" },
  secondaryCta: { label: "Let's Talk", href: "#contact" },
  stats: [
    { value: "5", label: "Projects" },
    { value: "3", label: "Experience Roles" },
    { value: "4", label: "Communities Led" },
    { value: "1", label: "Research Paper" },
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
  summary:
    "Based in Mumbai, Maharashtra, India, I'm pursuing a B.Sc. in Computer Science at B. K. Birla Night College, Kalyan (University of Mumbai). I work across full-stack web development, IoT hardware, ethical AI research, data analytics, and student entrepreneurship.",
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
        "Entrepreneurship Cell Co-ordinator and active contributor across UTKARSHA, Cyber Drishti, and NSS. Co-founder of Campus Connect.",
      icon: "users",
    },
    {
      title: "Researcher",
      description:
        "Published author of a research paper on ethical AI and Indian Knowledge Systems.",
      icon: "book",
    },
  ] satisfies AboutCard[],
};

export const experienceData = {
  tag: "Experience",
  heading: "Work & internships.",
  items: [
    {
      organization: "B. K. Birla Night College, Kalyan",
      role: "Entrepreneurship Cell Co-ordinator",
      period: "June 2026 – Present",
      location: "Kalyan, Maharashtra, India",
      bullets: [
        "Lead and coordinate entrepreneurship initiatives focused on innovation, ideation, startup development, and student engagement.",
        "Collaborate with faculty, student teams, and stakeholders to execute workshops, competitions, and awareness sessions.",
        "Manage end-to-end planning, team coordination, logistics, and on-ground execution for student-driven startup activities.",
      ],
    },
    {
      organization: "Self-employed",
      role: "Entrepreneur",
      period: "February 2025 – Present",
      bullets: [
        "Building technology and startup initiatives including KAVYNX Smart Helmet and early-stage product concepts.",
      ],
    },
    {
      organization: "B. K. Birla Night College, Kalyan",
      role: "Student Intern",
      period: "July 2025 – February 2026",
      location: "Kalyan, Maharashtra, India",
      bullets: [
        "Completed a structured 120-hour internship as part of the FY B.Sc. Computer Science curriculum, earning 4 academic credits.",
        "Contributed across UTKARSHA E-Newsletter, College Website management, Campus Connect, and Cyber Drishti Cell.",
        "Supported development of Campus Connect and designed templates, flyers, and digital communication materials.",
      ],
    },
  ] satisfies ExperienceItem[],
};

export const educationData = {
  tag: "Education",
  heading: "Academic background.",
  items: [
    {
      institution: "B. K. Birla Night College, Kalyan",
      degree: "Bachelor of Science (Computer Science)",
      period: "2026",
      location: "Kalyan, Maharashtra, India",
    },
    {
      institution: "University of Mumbai",
      degree: "Bachelor of Science (Computer Science)",
    },
    {
      institution: "Mohindar Singh Kabal Singh College of Arts & Commerce",
      degree: "Junior / Pre-University Studies",
      location: "Kalyan West, Maharashtra, India",
    },
  ] satisfies EducationItem[],
};

export const leadershipData = {
  tag: "Leadership",
  heading: "Communities & initiatives.",
  items: [
    {
      organization: "Campus Connect",
      role: "Co-Founder",
      period: "Live Product",
      description:
        "Co-founded a unified campus platform for attendance, academics, student engagement, digital IDs and college administration.",
    },
    {
      organization: "Entrepreneurship Cell",
      role: "Co-ordinator (B. K. Birla Night College, Kalyan)",
      period: "June 2026 – Present",
      description:
        "Coordinate startup workshops, competitions, and ideation programs to help students turn ideas into actionable ventures.",
    },
    {
      organization: "UTKARSHA",
      role: "E-Newsletter & Design Contributor",
      period: "Campus Initiative",
      description:
        "Designed templates, flyers, and digital communication materials for institutional activities and the UTKARSHA E-Newsletter.",
    },
    {
      organization: "Cyber Drishti",
      role: "Cyber Awareness & Outreach",
      period: "Community Initiative",
      description:
        "Contributed to inter-collegiate cyber awareness and digital literacy campaigns through the Cyber Drishti Cell.",
    },
    {
      organization: "NSS",
      role: "National Service Scheme",
      period: "Social Impact",
      description:
        "Worked with NSS and student-led community initiatives.",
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
      role: "Co-Founder",
      status: "Live",
      description:
        "A unified campus platform that brings a student's college life into one app: intelligent attendance, academics, student engagement, digital IDs and college administration.",
      icon: "🎓",
      tech: ["Co-Founder", "EdTech", "Campus Platform"],
      stack: [],
      featured: true,
      liveUrl: "https://campusconnect.indevs.in/",
      github: "",
      demo: "",
    },
    {
      id: "moveon",
      title: "MoveON",
      role: "Founder",
      status: "Live",
      liveName: "Live as AquaCommute",
      description:
        "A verified corporate carpooling and daily office-commute platform for the Mumbai Metropolitan Region. Commuters on the same route share their commute with verified corporate professionals, with identity checks, boarding OTP verification and emergency access built in.",
      icon: "🚕",
      tech: ["Carpooling", "Mumbai Metropolitan Region", "Verified commuters"],
      stack: [],
      liveUrl: "https://aqua-commute.vercel.app/",
      github: "",
      demo: "",
    },
    {
      id: "magazine-design",
      title: "Magazine & E-Newsletter Design",
      description:
        "Designed college magazines, UTKARSHA E-Newsletter templates, flyers, reports, and event branding.",
      icon: "🎨",
      tech: ["Figma", "UI/UX", "Editorial", "Branding"],
      github: "",
      demo: "",
    },
    {
      id: "cyber-drishti",
      title: "Cyber Drishti",
      description:
        "Cyber awareness and digital literacy initiative featuring inter-collegiate activities and community outreach.",
      icon: "🛡️",
      tech: ["Security", "Community", "Outreach", "Web"],
      github: "",
      demo: "",
    },
  ] satisfies ProjectItem[],
};

export const publications: PublicationItem[] = [
  {
    title:
      "Ethical Artificial Intelligence Through Indian Knowledge Systems: A Conceptual Study",
    authors: ["Pransu Bharat Mishra", "Aditya Vijayshankar Mishra"],
    venue: "Journal of Research and Development",
    issn: "2230-9578",
    volume: "18",
    issue: "4(VII)",
    pages: "174-181",
    publishedDate: "2026-04-30",
    publishedDisplay: "Published 30 April 2026",
    doi: "10.5281/zenodo.21503287",
    doiUrl: "https://doi.org/10.5281/zenodo.21503287",
    recordUrl: "https://zenodo.org/records/21503287",
    pdfUrl: "https://zenodo.org/records/21503287/files/180434..pdf?download=1",
    affiliation: "B K Birla Night College, Kalyan",
    type: "Journal article",
    access: "Open access",
    description:
      "A conceptual study of how Indian Knowledge Systems can strengthen AI ethics. It maps concepts such as Dharma (duty), Ahimsa (non-violence), Satya (truthfulness), Karma (accountability) and Lokasangraha (collective welfare) to modern AI challenges like algorithmic bias, transparency, accountability and inclusive deployment. The work combines analysis of classical texts and Indian AI policy, including NITI Aayog's Responsible AI principles, with a survey of 216 respondents.",
    keywords: [
      "Ethical AI",
      "Indian Knowledge Systems",
      "Responsible AI",
      "AI Governance",
    ],
    orcid: "",
    googleScholar: "",
  },
];

export const researchData = {
  tag: "Research",
  heading: "Published research",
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
      category: "Data & Analytics",
      items: ["Data Analysis", "Tableau", "Excel"],
    },
    {
      category: "AI",
      items: ["Generative AI"],
    },
    {
      category: "Data & AI",
      items: ["Data Science", "Data Analysis", "AI for Data Scientists"],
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

export const certifications: CertificationItem[] = [
  {
    title: "Claude 101",
    issuer: "Anthropic (Claude Academy)",
    type: "Course completion",
    description:
      "Foundational course on working with Claude, Anthropic's AI assistant. Covers how to write clear prompts, use AI for writing, research and analysis, and get reliable results from generative AI tools in everyday study and work.",
    skills: ["Generative AI", "Prompt Writing", "AI Tools"],
    credentialUrl:
      "https://academy.claude.com/verify/e9905572511aa695da1ac7702698f2be",
    icon: "award",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia (via Forage)",
    type: "Virtual job simulation",
    description:
      "Completed a virtual job simulation based on the work of Deloitte Australia's analytics team. Worked through practical tasks on analysing data, building a dashboard to present insights, and using Excel to classify data and draw clear conclusions for a client-style scenario.",
    skills: ["Data Analysis", "Tableau", "Excel", "Data Visualization"],
    credentialUrl:
      "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6b276d6360c081e7818e140b_1797763842636_completion_certificate.pdf",
    icon: "badge",
  },
];

export const certificationsData = {
  tag: "Certifications",
  heading: "Learning and credentials",
  items: certifications,
};

export const contactData = {
  tag: "Contact",
  heading: "Let's build something great",
  roleLine: "Co-Founder, Campus Connect",
  subtext:
    "Reach out to Pransu Mishra — open for internships, collaborations and startup opportunities.",
  email: "becoming0pransu@gmail.com",
  linkedin: "https://www.linkedin.com/in/pransu-mishra-b663873b7",
  instagram: "https://www.instagram.com/whyalways.pransu/",
  x: "https://x.com/becoming_pransu",
  medium: "https://medium.com/@becoming0pransu",
  campusConnectUrl: "https://campusconnect.indevs.in/",
  /** Add your GitHub profile URL or Resume PDF URL below to automatically render those buttons */
  github: "",
  resumeUrl: "",
};
