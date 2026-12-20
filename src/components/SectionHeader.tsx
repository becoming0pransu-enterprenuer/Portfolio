import { Reveal } from "@/components/Reveal";

interface SectionHeaderProps {
  tag: string;
  heading: string;
}

/** Shared section eyebrow tag and heading with scroll-reveal. */
export function SectionHeader({ tag, heading }: SectionHeaderProps) {
  return (
    <Reveal>
      <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[var(--blue2)] uppercase">
        {tag}
      </p>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
        {heading}
      </h2>
    </Reveal>
  );
}
