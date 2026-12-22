import type { IconType } from "react-icons";
import {
  FaChartColumn,
  FaEnvelope,
  FaFileExcel,
  FaGlobe,
  FaLinkedin,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import {
  SiBluetooth,
  SiCplusplus,
  SiEspressif,
  SiFigma,
  SiFirebase,
  SiGithub,
  SiInstagram,
  SiJavascript,
  SiMedium,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiX,
} from "react-icons/si";

export interface BrandIconEntry {
  label: string;
  Icon: IconType;
  color: string;
  rimLight?: boolean;
  igGradient?: boolean;
  source: string;
}

export const BRAND_ICON_MAP: Record<string, BrandIconEntry> = {
  javascript: {
    label: "JavaScript",
    Icon: SiJavascript,
    color: "#F7DF1E",
    source: "react-icons/si (SiJavascript)",
  },
  react: {
    label: "React",
    Icon: SiReact,
    color: "#61DAFB",
    source: "react-icons/si (SiReact)",
  },
  "next.js": {
    label: "Next.js",
    Icon: SiNextdotjs,
    color: "#ffffff",
    source: "react-icons/si (SiNextdotjs)",
  },
  "tailwind css": {
    label: "Tailwind CSS",
    Icon: SiTailwindcss,
    color: "#06B6D4",
    source: "react-icons/si (SiTailwindcss)",
  },
  python: {
    label: "Python",
    Icon: SiPython,
    color: "#3776AB",
    rimLight: true,
    source: "react-icons/si (SiPython)",
  },
  "c/c++": {
    label: "C/C++",
    Icon: SiCplusplus,
    color: "#00599C",
    rimLight: true,
    source: "react-icons/si (SiCplusplus)",
  },
  esp32: {
    label: "ESP32",
    Icon: SiEspressif,
    color: "#E7352C",
    source: "react-icons/si (SiEspressif)",
  },
  firebase: {
    label: "Firebase",
    Icon: SiFirebase,
    color: "#FFCA28",
    source: "react-icons/si (SiFirebase)",
  },
  figma: {
    label: "Figma",
    Icon: SiFigma,
    color: "#F24E1E",
    source: "react-icons/si (SiFigma)",
  },
  tableau: {
    label: "Tableau",
    Icon: FaChartColumn,
    color: "#8b93a1",
    source: "react-icons/fa6 (FaChartColumn - fallback, SiTableau not in Si)",
  },
  excel: {
    label: "Excel",
    Icon: FaFileExcel,
    color: "#217346",
    source: "react-icons/fa6 (FaFileExcel)",
  },
  "generative ai": {
    label: "Generative AI",
    Icon: FaWandMagicSparkles,
    color: "#60a5fa",
    source: "react-icons/fa6 (FaWandMagicSparkles)",
  },
  ai: {
    label: "AI",
    Icon: FaWandMagicSparkles,
    color: "#60a5fa",
    source: "react-icons/fa6 (FaWandMagicSparkles)",
  },
  ble: {
    label: "BLE",
    Icon: SiBluetooth,
    color: "#0082FC",
    source: "react-icons/si (SiBluetooth)",
  },
  vercel: {
    label: "Vercel",
    Icon: SiVercel,
    color: "#ffffff",
    source: "react-icons/si (SiVercel)",
  },
  github: {
    label: "GitHub",
    Icon: SiGithub,
    color: "#ffffff",
    source: "react-icons/si (SiGithub)",
  },
  linkedin: {
    label: "LinkedIn",
    Icon: FaLinkedin,
    color: "#0A66C2",
    source: "react-icons/fa6 (FaLinkedin)",
  },
  instagram: {
    label: "Instagram",
    Icon: SiInstagram,
    color: "#DD2A7B",
    igGradient: true,
    source: "react-icons/si (SiInstagram + linearGradient)",
  },
  x: {
    label: "X",
    Icon: SiX,
    color: "#ffffff",
    source: "react-icons/si (SiX)",
  },
  medium: {
    label: "Medium",
    Icon: SiMedium,
    color: "#ffffff",
    source: "react-icons/si (SiMedium)",
  },
  email: {
    label: "Email",
    Icon: FaEnvelope,
    color: "#60a5fa",
    source: "react-icons/fa6 (FaEnvelope)",
  },
  globe: {
    label: "Website",
    Icon: FaGlobe,
    color: "#60a5fa",
    source: "react-icons/fa6 (FaGlobe)",
  },
};

export function getBrandIcon(name: string): BrandIconEntry | undefined {
  return BRAND_ICON_MAP[name.toLowerCase().trim()];
}
