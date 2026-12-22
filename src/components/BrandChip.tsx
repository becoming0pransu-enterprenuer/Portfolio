import { getBrandIcon } from "@/data/brandIcons";

interface BrandChipProps {
  iconKey: string;
  label?: string;
  href?: string;
  ariaLabel?: string;
  className?: string;
}

/** Monospace pill chip with 18px original-color brand logo and blue hover lift. */
export function BrandChip({
  iconKey,
  label,
  href,
  ariaLabel,
  className = "",
}: BrandChipProps) {
  const entry = getBrandIcon(iconKey);
  const displayLabel = label ?? entry?.label ?? iconKey;

  const baseClass = `inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface2)] px-[14px] py-[8px] font-mono text-[13px] font-medium text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:shadow-[0_6px_18px_-6px_var(--glow)] ${className}`;

  const iconEl = entry ? (
    <entry.Icon
      size={18}
      aria-hidden="true"
      className="shrink-0"
      style={{
        color: entry.igGradient ? undefined : entry.color,
        fill: entry.igGradient ? "url(#pransu-ig-gradient)" : undefined,
        filter: entry.rimLight
          ? "drop-shadow(0 0 1px rgba(232,236,242,0.6))"
          : undefined,
      }}
    />
  ) : null;

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel ?? displayLabel}
        className={baseClass}
      >
        {iconEl}
        <span>{displayLabel}</span>
      </a>
    );
  }

  return (
    <span className={baseClass}>
      {iconEl}
      <span>{displayLabel}</span>
    </span>
  );
}
