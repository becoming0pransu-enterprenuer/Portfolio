import {
  aboutData,
  certificationsData,
  contactData,
  educationData,
  experienceData,
  heroData,
  leadershipData,
  projectsData,
  publications,
  siteConfig,
  skillsData,
} from "@/data/portfolio";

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
  brandLeft: siteConfig.brand,
  brandRight: "BUILDS",
  ownerName: `${heroData.firstName} ${heroData.lastName}`,
  availability: siteConfig.statusText,
  designation: heroData.roles.slice(0, 3).join(" · "),
  location: "Mumbai, Maharashtra, India",
  locationShort: "Mumbai, Maharashtra, India",
  seoTitle: siteConfig.title,
  seoDescription: siteConfig.description,
  siteUrl: siteConfig.url,
  email: contactData.email,
  avatar: heroData.avatar.src,
};

export const NAV_LINKS = [
  { index: "01", label: "Work", href: "#work" },
  { index: "02", label: "About", href: "#about" },
  { index: "03", label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS = [
  {
    label: "Email",
    handle: contactData.email,
    href: `mailto:${contactData.email}`,
    external: false,
  },
  {
    label: "LinkedIn",
    handle: "LinkedIn",
    href: contactData.linkedin,
    external: true,
  },
  ...(contactData.instagram
    ? [
        {
          label: "Instagram",
          handle: "Instagram",
          href: contactData.instagram,
          external: true,
        },
      ]
    : []),
  ...(contactData.x
    ? [{ label: "X", handle: "X", href: contactData.x, external: true }]
    : []),
  ...(contactData.medium
    ? [
        {
          label: "Medium",
          handle: "Medium",
          href: contactData.medium,
          external: true,
        },
      ]
    : []),
  ...(contactData.campusConnectUrl
    ? [
        {
          label: "Campus Connect",
          handle: "Campus Connect",
          href: contactData.campusConnectUrl,
          external: true,
        },
      ]
    : []),
  ...(contactData.github
    ? [
        {
          label: "GitHub",
          handle: "GitHub",
          href: contactData.github,
          external: true,
        },
      ]
    : []),
  ...(contactData.resumeUrl
    ? [
        {
          label: "Resume",
          handle: "Resume",
          href: contactData.resumeUrl,
          external: true,
        },
      ]
    : []),
];

export const HERO = {
  line1: heroData.firstName,
  line2Prefix: "",
  line2Accent: heroData.lastName,
  description: heroData.lead,
  primaryCta: heroData.primaryCta,
  secondaryCta: heroData.secondaryCta,
};

// Exact unique skills pulled straight from portfolio.ts
const allSkills = Array.from(
  new Set(skillsData.groups.flatMap((group) => group.items))
);

export const TECH_MARQUEE = allSkills;
export const SKILLS_MARQUEE = allSkills;

// Exact featured projects pulled straight from portfolio.ts
const kavynx = projectsData.items.find((p) => p.id === "kavynx-smart-helmet");
const campusConnect = projectsData.items.find((p) => p.id === "campus-connect");
const moveon = projectsData.items.find((p) => p.id === "moveon");

export const FEATURED_PROJECTS: FeaturedProject[] = [
  ...(kavynx
    ? [
        {
          number: "01",
          id: kavynx.id,
          category: kavynx.featured ? "Featured Project" : "Project",
          title: kavynx.title,
          status: kavynx.status ?? "Featured",
          description: kavynx.description,
          tech: kavynx.tech,
          mockupType: "kavach" as const,
          href: kavynx.liveUrl || kavynx.demo || kavynx.github || undefined,
        },
      ]
    : []),
  ...(campusConnect
    ? [
        {
          number: "02",
          id: campusConnect.id,
          category: campusConnect.role ?? "Project",
          title: campusConnect.title,
          status: campusConnect.status ?? "Live",
          description: campusConnect.description,
          tech: campusConnect.tech,
          mockupType: "datascience" as const,
          href:
            campusConnect.liveUrl ||
            campusConnect.demo ||
            campusConnect.github ||
            undefined,
        },
      ]
    : []),
  ...(moveon
    ? [
        {
          number: "03",
          id: moveon.id,
          category: moveon.liveName ?? moveon.role ?? "Project",
          title: moveon.title,
          status: moveon.status ?? "Live",
          description: moveon.description,
          tech: moveon.tech,
          mockupType: "moveon" as const,
          href: moveon.liveUrl || moveon.demo || moveon.github || undefined,
        },
      ]
    : []),
];

// Remaining real projects + published research pulled straight from portfolio.ts
const remainingProjects = projectsData.items.filter(
  (p) => !["kavynx-smart-helmet", "campus-connect", "moveon"].includes(p.id)
);

export const MORE_WORK: MoreWorkItem[] = [
  ...remainingProjects.map((p, idx) => ({
    id: p.id,
    badge: p.tech[0] ?? "Project",
    badgeTone: (idx % 2 === 0 ? "neutral" : "blue") as MoreWorkItem["badgeTone"],
    org: p.role ?? "Project",
    title: p.title,
    description: p.description,
    year: p.status ?? "Portfolio",
    href: p.liveUrl || p.demo || p.github || undefined,
    glowHue: idx % 2 === 0 ? 210 : 220,
  })),
  ...publications.map((pub) => ({
    id: pub.doi,
    badge: pub.type,
    badgeTone: "ember" as const,
    org: pub.venue,
    title: pub.title,
    description: pub.description,
    year: pub.publishedDisplay,
    href: pub.doiUrl,
    glowHue: 217,
  })),
];

export const APPROACH = {
  eyebrow: aboutData.tag.toUpperCase(),
  quote: aboutData.heading,
  subHeading: contactData.roleLine ?? SITE.designation,
  bio: aboutData.summary,
};

// Exact Experience, Education, Leadership, and Certifications pulled straight from portfolio.ts
export const TIMELINE: TimelineEntry[] = [
  {
    heading: experienceData.tag,
    role: experienceData.heading,
    period: `${experienceData.items.length} Roles`,
    items: experienceData.items.map((item) => ({
      title: `${item.role} — ${item.organization}`,
      detail: item.bullets.join(" "),
      meta: item.period,
    })),
  },
  {
    heading: educationData.tag,
    role: educationData.heading,
    period: `${educationData.items.length} Entries`,
    items: educationData.items.map((item) => ({
      title: item.institution,
      detail: [item.degree, item.location].filter(Boolean).join(" · "),
      meta: item.period,
    })),
  },
  {
    heading: leadershipData.tag,
    role: leadershipData.heading,
    period: `${leadershipData.items.length} Communities`,
    items: leadershipData.items.map((item) => ({
      title: `${item.organization} — ${item.role}`,
      detail: item.description,
      meta: item.period,
    })),
  },
  {
    heading: certificationsData.tag,
    role: certificationsData.heading,
    period: `${certificationsData.items.length} Credentials`,
    items: certificationsData.items.map((cert) => ({
      title: `${cert.title} — ${cert.issuer}`,
      detail: cert.description,
      meta: cert.type,
      href: cert.credentialUrl || undefined,
    })),
  },
];

export const CONTACT = {
  eyebrow: contactData.tag.toUpperCase(),
  headingLine1: "Let's build something ",
  headingAccent: "great",
  headingLine2: "",
  description: contactData.subtext,
};
