export const BOT_SIZE = 96;

interface ChandraguptaSvgProps {
  state: "idle" | "hover" | "open";
}

/** Original flat-cartoon SVG character "Chandragupta" with closed/open laptop states. */
export function ChandraguptaSvg({ state }: ChandraguptaSvgProps) {
  return (
    <svg
      viewBox="0 0 84 96"
      aria-hidden="true"
      data-state={state}
      className="cg-root h-[84px] w-auto overflow-visible sm:h-[96px]"
      style={{
        filter: "drop-shadow(0 0 7px rgba(59, 130, 246, 0.38))",
      }}
    >
      {/* Soft blue ground shadow */}
      <ellipse cx="42" cy="91" rx="22" ry="3.5" fill="rgba(59, 130, 246, 0.28)" />

      <g className="cg-body-bob">
        {/* Brown sandals */}
        <ellipse cx="33" cy="87" rx="6.5" ry="2.6" fill="#78350f" stroke="#3b82f6" strokeWidth="0.7" />
        <ellipse cx="49" cy="87" rx="6.5" ry="2.6" fill="#78350f" stroke="#3b82f6" strokeWidth="0.7" />

        {/* White dhoti-style trousers */}
        <path
          d="M30 69 L28 85 L37 85 L39 73 L43 73 L45 85 L54 85 L52 69 Z"
          fill="#e8ecf2"
          stroke="#3b82f6"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Cream / off-white long kurta */}
        <path
          d="M27 38 C27 35, 55 35, 55 38 L56 71 C56 73, 26 73, 26 71 Z"
          fill="#f3ead8"
          stroke="#3b82f6"
          strokeWidth="0.9"
        />

        {/* Darker stole/scarf over shoulder */}
        <path
          d="M31 37 L37 37 L36 72 L29 72 Z"
          fill="#1e293b"
          stroke="#60a5fa"
          strokeWidth="0.7"
          className="cg-stole"
        />

        {/* Free arm (waves on hover) */}
        <g className="cg-wave-arm">
          <path
            d="M27 41 L17 50 L21 54 L29 47"
            fill="#f3ead8"
            stroke="#3b82f6"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="52" r="3.2" fill="#e5b28a" stroke="#3b82f6" strokeWidth="0.7" />
        </g>

        {/* Right arm holding laptop */}
        <path
          d="M54 41 L61 52 L56 56 L51 47"
          fill="#f3ead8"
          stroke="#3b82f6"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <circle cx="58" cy="54" r="3.2" fill="#e5b28a" stroke="#3b82f6" strokeWidth="0.7" />

        {/* Head & Neck */}
        <rect x="37" y="33" width="8" height="6" rx="2" fill="#e5b28a" />
        {/* Dark hair back */}
        <path d="M27 21 C26 30, 29 35, 34 34 L48 34 C53 35, 56 30, 55 21 Z" fill="#111827" />
        {/* Face */}
        <circle cx="41" cy="24" r="11.5" fill="#e5b28a" stroke="#3b82f6" strokeWidth="0.8" />

        {/* Orange/saffron turban with gold band */}
        <path
          d="M26 21 C25 10, 35 4, 43 5 C52 6, 58 13, 56 22 C50 18, 33 18, 26 21 Z"
          fill="#ea580c"
          stroke="#3b82f6"
          strokeWidth="0.9"
        />
        <path
          d="M27 19 C34 15, 48 15, 55 19"
          stroke="#f59e0b"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M31 12 C37 9, 46 10, 52 14"
          stroke="#c2410c"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Eyes (blink) */}
        <g className="cg-eye-blink">
          <circle cx="37" cy="23.5" r="1.4" fill="#0f172a" />
          <circle cx="46" cy="23.5" r="1.4" fill="#0f172a" />
        </g>

        {/* Round orange-tinted glasses */}
        <circle
          cx="37"
          cy="23.5"
          r="3.8"
          fill="rgba(251, 146, 60, 0.28)"
          stroke="#fb923c"
          strokeWidth="1.2"
        />
        <circle
          cx="46"
          cy="23.5"
          r="3.8"
          fill="rgba(251, 146, 60, 0.28)"
          stroke="#fb923c"
          strokeWidth="1.2"
        />
        <line x1="40.8" y1="23.5" x2="42.2" y2="23.5" stroke="#fb923c" strokeWidth="1.2" />

        {/* Black moustache & friendly smile */}
        <path
          d="M35 28.5 Q38.5 26.5 41.5 28.5 Q44.5 26.5 48 28.5 Q44.5 30.2 41.5 29.2 Q38.5 30.2 35 28.5 Z"
          fill="#0f172a"
        />
        <path
          d="M39 31.2 Q41.5 32.8 44 31.2"
          stroke="#7c2d12"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />

        {/* Laptop held in front */}
        <g transform="translate(36, 46)">
          {/* Laptop lid (hinged at bottom edge y=13) */}
          <g className="cg-laptop-lid">
            <rect
              x="2"
              y="0"
              width="24"
              height="14"
              rx="2"
              fill="#121821"
              stroke="#3b82f6"
              strokeWidth="1.2"
            />
            <g className="cg-laptop-screen">
              <rect x="4" y="2" width="20" height="10" rx="1" fill="#0d1b36" />
              {/* Glowing blue code lines + blinking cursor */}
              <line x1="6" y1="4.5" x2="15" y2="4.5" stroke="#60a5fa" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="6" y1="7" x2="20" y2="7" stroke="#3b82f6" strokeWidth="1.1" strokeLinecap="round" />
              <line x1="6" y1="9.5" x2="13" y2="9.5" stroke="#93c5fd" strokeWidth="1.1" strokeLinecap="round" />
              <rect x="15" y="8.8" width="1.5" height="1.8" fill="#60a5fa" className="animate-blink-cursor" />
            </g>
          </g>

          {/* Laptop base */}
          <path
            d="M0 14 L28 14 L26 17 L2 17 Z"
            fill="#1d2530"
            stroke="#3b82f6"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}

/** 28px head-only Chandragupta avatar for chat panel header and bot messages. */
export function ChandraguptaHeadAvatar() {
  return (
    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#3b82f6]/60 bg-[#0d1117]">
      <svg viewBox="22 2 38 36" className="h-7 w-7" aria-hidden="true">
        <path d="M27 21 C26 30, 29 35, 34 34 L48 34 C53 35, 56 30, 55 21 Z" fill="#111827" />
        <circle cx="41" cy="24" r="11.5" fill="#e5b28a" />
        <path
          d="M26 21 C25 10, 35 4, 43 5 C52 6, 58 13, 56 22 C50 18, 33 18, 26 21 Z"
          fill="#ea580c"
        />
        <path
          d="M27 19 C34 15, 48 15, 55 19"
          stroke="#f59e0b"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="37" cy="23.5" r="1.4" fill="#0f172a" />
        <circle cx="46" cy="23.5" r="1.4" fill="#0f172a" />
        <circle cx="37" cy="23.5" r="3.8" fill="rgba(251, 146, 60, 0.28)" stroke="#fb923c" strokeWidth="1.2" />
        <circle cx="46" cy="23.5" r="3.8" fill="rgba(251, 146, 60, 0.28)" stroke="#fb923c" strokeWidth="1.2" />
        <line x1="40.8" y1="23.5" x2="42.2" y2="23.5" stroke="#fb923c" strokeWidth="1.2" />
        <path
          d="M35 28.5 Q38.5 26.5 41.5 28.5 Q44.5 26.5 48 28.5 Q44.5 30.2 41.5 29.2 Q38.5 30.2 35 28.5 Z"
          fill="#0f172a"
        />
      </svg>
    </span>
  );
}
