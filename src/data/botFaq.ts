import { contactData, educationData, publications } from "@/data/portfolio";

export interface BotAction {
  label: string;
  href: string;
}

export interface BotFaqItem {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  actions?: BotAction[];
}

export const botGreeting =
  "Hi, I am Chitragupta. How can I help you?";

export const botFallback: { answer: string; actions: BotAction[] } = {
  answer:
    "I don't have an answer for that yet. You can ask Pransu directly by email or on LinkedIn.",
  actions: [
    { label: "Email him", href: `mailto:${contactData.email}` },
    { label: "LinkedIn", href: contactData.linkedin },
  ],
};

const educationSummary = educationData.items
  .map((item) =>
    item.period
      ? `${item.degree} at ${item.institution} (${item.period})`
      : `${item.degree} at ${item.institution}`
  )
  .join("; ");

const contactActions: BotAction[] = [
  { label: "Email", href: `mailto:${contactData.email}` },
  { label: "LinkedIn", href: contactData.linkedin },
  ...(contactData.instagram
    ? [{ label: "Instagram", href: contactData.instagram }]
    : []),
  ...(contactData.x ? [{ label: "X", href: contactData.x }] : []),
  ...(contactData.medium ? [{ label: "Medium", href: contactData.medium }] : []),
  ...(contactData.github ? [{ label: "GitHub", href: contactData.github }] : []),
];

const resumeActions: BotAction[] = contactData.resumeUrl
  ? [{ label: "View Resume", href: contactData.resumeUrl }]
  : [{ label: "Email him", href: `mailto:${contactData.email}` }];

export const botFaqItems: BotFaqItem[] = [
  {
    id: "about",
    question: "Who is Pransu?",
    answer:
      "Pransu Mishra is Co-Founder of Campus Connect, a software developer, researcher, IoT innovator, entrepreneur and student leader from Mumbai. He builds technology products that mix software, hardware and design, including the KAVYNX Smart Helmet.",
    keywords: ["who", "pransu", "about", "introduce", "yourself", "background"],
  },
  {
    id: "kavynx",
    question: "What is KAVYNX?",
    answer:
      "KAVYNX is an AI + IoT smart safety helmet created by Pransu. It offers accident detection, SOS and emergency response, BLE communication and rider monitoring, built around an ESP32 microcontroller.",
    keywords: [
      "kavynx",
      "helmet",
      "smart",
      "accident",
      "sos",
      "iot",
      "safety",
      "esp32",
    ],
    actions: [{ label: "See projects", href: "#projects" }],
  },
  {
    id: "campusconnect",
    question: "What is Campus Connect?",
    answer:
      "Campus Connect is a unified campus platform that Pransu co-founded. It brings attendance, academics, student engagement, digital IDs and college administration into one app.",
    keywords: [
      "campus",
      "connect",
      "campusconnect",
      "cofounder",
      "co-founder",
      "college",
      "attendance",
      "academics",
      "digital",
      "id",
      "app",
      "edtech",
    ],
    actions: [
      ...(contactData.campusConnectUrl
        ? [{ label: "Visit Campus Connect", href: contactData.campusConnectUrl }]
        : []),
      { label: "See projects", href: "#projects" },
    ],
  },
  {
    id: "projects",
    question: "What projects has he built?",
    answer:
      "Featured work: KAVYNX Smart Helmet, Campus Connect (a campus platform he co-founded, covering attendance, academics, student engagement, digital IDs and administration), MoveON (a verified corporate carpooling and daily commute platform for the Mumbai Metropolitan Region), Magazine Design (college magazines, reports and event branding) and Cyber Drishti (a cyber awareness initiative).",
    keywords: [
      "project",
      "projects",
      "work",
      "built",
      "portfolio",
      "made",
      "campus",
      "magazine",
      "cyber",
    ],
    actions: [{ label: "View projects", href: "#projects" }],
  },
  {
    id: "skills",
    question: "What are his skills?",
    answer:
      "Frontend: JavaScript, React, Next.js, Tailwind CSS. Languages: Python, C/C++. Data & Analytics: Data Analysis, Tableau, Excel, Generative AI. Hardware and backend: ESP32, Firebase. Design: Figma and UI/UX.",
    keywords: [
      "skill",
      "skills",
      "tech",
      "stack",
      "technologies",
      "language",
      "languages",
      "react",
      "python",
      "tools",
      "tableau",
      "excel",
    ],
    actions: [{ label: "See skills", href: "#skills" }],
  },
  {
    id: "moveon",
    question: "What is MoveON?",
    answer:
      "MoveON is a verified corporate carpooling and daily commute platform for the Mumbai Metropolitan Region that Pransu is building.",
    keywords: [
      "moveon",
      "aquacommute",
      "startup",
      "carpooling",
      "commute",
      "ride",
      "ridehailing",
      "taxi",
      "cab",
      "founder",
      "entrepreneur",
    ],
    actions: [
      { label: "Visit website", href: "https://aqua-commute.vercel.app/" },
    ],
  },
  {
    id: "leadership",
    question: "Which communities has he worked with?",
    answer:
      "Pransu has worked with UTKARSHA, Cyber Drishti, NSS and the Entrepreneurship Cell, along with other student initiatives.",
    keywords: [
      "leadership",
      "leader",
      "community",
      "communities",
      "nss",
      "utkarsha",
      "cell",
      "ecell",
      "volunteer",
      "student",
    ],
    actions: [{ label: "See leadership", href: "#leadership" }],
  },
  {
    id: "hire",
    question: "Is he open to work or collaboration?",
    answer:
      "Yes. Pransu is open to internships, collaborations and startup opportunities. The best way to reach him is by email or LinkedIn.",
    keywords: [
      "hire",
      "hiring",
      "job",
      "internship",
      "intern",
      "work",
      "collaborate",
      "collaboration",
      "opportunity",
      "freelance",
      "available",
    ],
    actions: [
      { label: "Email him", href: `mailto:${contactData.email}` },
      { label: "LinkedIn", href: contactData.linkedin },
    ],
  },
  {
    id: "contact",
    question: "How can I contact him?",
    answer: `You can email ${contactData.email}, message him on LinkedIn, or connect on Instagram (@whyalways.pransu), X, and Medium.`,
    keywords: [
      "contact",
      "email",
      "mail",
      "reach",
      "connect",
      "linkedin",
      "instagram",
      "insta",
      "x",
      "twitter",
      "medium",
      "message",
      "dm",
    ],
    actions: contactActions,
  },
  {
    id: "location",
    question: "Where is he based?",
    answer: "Pransu is from Mumbai, Maharashtra, India.",
    keywords: ["where", "location", "based", "city", "mumbai", "india", "live"],
  },
  {
    id: "resume",
    question: "Can I see his resume?",
    answer:
      "If a resume link is available it appears below. Otherwise please email Pransu and he will share it.",
    keywords: ["resume", "cv", "download", "curriculum"],
    actions: resumeActions,
  },
  {
    id: "certifications",
    question: "What certifications does he have?",
    answer:
      "Pransu has completed Claude 101 from Anthropic's Claude Academy and the Deloitte Australia Data Analytics Job Simulation (via Forage).",
    keywords: [
      "certification",
      "certifications",
      "certificate",
      "course",
      "courses",
      "deloitte",
      "claude",
      "forage",
      "simulation",
      "analytics",
      "learning",
    ],
    actions: [{ label: "See certifications", href: "#certifications" }],
  },
  ...(publications.length > 0
    ? [
        {
          id: "research",
          question: "Has he published any research?",
          answer:
            "Yes. Pransu co-authored a paper, 'Ethical Artificial Intelligence Through Indian Knowledge Systems: A Conceptual Study', published on 30 April 2026 in the Journal of Research and Development (Vol. 18, Issue 4). It explores how concepts like Dharma, Ahimsa, Satya, Karma and Lokasangraha can guide ethical AI.",
          keywords: [
            "research",
            "researcher",
            "paper",
            "publication",
            "published",
            "journal",
            "ethical",
            "ethics",
            "iks",
            "indian",
            "knowledge",
            "doi",
            "zenodo",
            "author",
          ],
          actions: [
            { label: "Read the paper", href: publications[0].pdfUrl },
            { label: "See research", href: "#research" },
          ],
        } satisfies BotFaqItem,
      ]
    : []),
  ...(educationData.items.length > 0
    ? [
        {
          id: "education",
          question: "What is his education?",
          answer: `Pransu's academic background: ${educationSummary}.`,
          keywords: [
            "education",
            "college",
            "degree",
            "study",
            "studying",
            "university",
            "school",
          ],
          actions: [{ label: "See education", href: "#education" }],
        } satisfies BotFaqItem,
      ]
    : []),
];
