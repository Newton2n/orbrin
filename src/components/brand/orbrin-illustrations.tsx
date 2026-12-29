import { cn } from "cn";

export function OrbrinHeroOrbital({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-auto w-full select-none", className)}
    >
      <defs>
        <radialGradient id="orbrin-warm-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C08552" stopOpacity="0.4" />
          <stop offset="48%" stopColor="#8C5A3C" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4B2E2B" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="orbrin-ring-stroke"
          x1="90"
          y1="50"
          x2="550"
          y2="370"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F0C8A2" />
          <stop offset="45%" stopColor="#C08552" />
          <stop offset="100%" stopColor="#8C5A3C" />
        </linearGradient>
        <linearGradient
          id="orbrin-ring-fade"
          x1="160"
          y1="330"
          x2="500"
          y2="90"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8C5A3C" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#FFF8F0" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#C08552" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <circle cx="320" cy="210" r="198" fill="url(#orbrin-warm-aura)" />

      {/* Axis lines and outer orbital ellipses */}
      <g opacity="0.65">
        <line
          x1="320"
          y1="12"
          x2="320"
          y2="408"
          stroke="#FFF8F0"
          strokeOpacity="0.08"
          strokeDasharray="3 7"
        />
        <line
          x1="24"
          y1="210"
          x2="616"
          y2="210"
          stroke="#FFF8F0"
          strokeOpacity="0.08"
          strokeDasharray="3 7"
        />
        <ellipse
          cx="320"
          cy="210"
          rx="294"
          ry="148"
          transform="rotate(-14 320 210)"
          stroke="#C08552"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="2 7"
        />
        <ellipse
          cx="320"
          cy="210"
          rx="248"
          ry="186"
          transform="rotate(24 320 210)"
          stroke="#FFF8F0"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </g>

      {/* Fine radial tick ring */}
      <g>
        {Array.from({ length: 48 }).map((_, index) => {
          const angle = (index * 7.5 * Math.PI) / 180;
          const inner = index % 4 === 0 ? 196 : 202;
          const outer = 210;
          return (
            <line
              key={`orbit-tick-${index * 7.5}`}
              x1={320 + Math.cos(angle) * inner}
              y1={210 + Math.sin(angle) * inner}
              x2={320 + Math.cos(angle) * outer}
              y2={210 + Math.sin(angle) * outer}
              stroke="#E7B98D"
              strokeOpacity={index % 4 === 0 ? 0.45 : 0.2}
              strokeWidth={index % 4 === 0 ? 1.3 : 1}
            />
          );
        })}
      </g>

      {/* Static highlight arcs */}
      <path
        d="M112 210 A208 208 0 0 1 528 210"
        stroke="url(#orbrin-ring-fade)"
        strokeWidth="1.2"
      />
      <path
        d="M144 210 A176 176 0 0 0 496 210"
        stroke="url(#orbrin-ring-fade)"
        strokeWidth="1"
        strokeOpacity="0.7"
      />

      {/* Rotating orbit with satellites */}
      <g className="orbrin-svg-orbit">
        <circle
          cx="320"
          cy="210"
          r="148"
          stroke="url(#orbrin-ring-stroke)"
          strokeWidth="1.6"
          strokeDasharray="36 10 6 10"
          strokeLinecap="round"
        />
        <circle
          cx="320"
          cy="210"
          r="148"
          stroke="#FFF8F0"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        <circle
          cx="468"
          cy="210"
          r="24"
          stroke="#E7B98D"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle cx="468" cy="210" r="10" fill="#C08552" />
        <circle cx="468" cy="210" r="3.2" fill="#FFF8F0" />

        <circle
          cx="246"
          cy="338"
          r="15"
          stroke="#C08552"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle cx="246" cy="338" r="5" fill="#8C5A3C" />

        <circle
          cx="246"
          cy="82"
          r="7"
          fill="#2A1513"
          stroke="#E7B98D"
          strokeWidth="1.5"
        />
        <circle cx="448" cy="284" r="4" fill="#E7B98D" />
      </g>

      {/* Core system */}
      <circle
        cx="320"
        cy="210"
        r="112"
        stroke="#FFF8F0"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
      <circle
        cx="320"
        cy="210"
        r="92"
        stroke="#C08552"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 7"
      />
      <circle
        cx="320"
        cy="210"
        r="58"
        fill="#2A1513"
        fillOpacity="0.86"
        stroke="#C08552"
        strokeWidth="1.6"
      />
      <circle
        cx="320"
        cy="210"
        r="36"
        stroke="#E7B98D"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      <circle cx="320" cy="210" r="14" fill="#C08552" fillOpacity="0.3" />
      <circle cx="320" cy="210" r="6" fill="#FFF8F0" />
      <circle cx="320" cy="210" r="2.4" fill="#C08552" />

      {/* Fixed outer constellation nodes */}
      <circle cx="88" cy="138" r="3.5" fill="#C08552" fillOpacity="0.7" />
      <circle cx="552" cy="314" r="4.5" fill="#E7B98D" fillOpacity="0.65" />
      <path
        d="M84 316 L88 321 L84 326 L80 321 Z"
        fill="#8C5A3C"
        fillOpacity="0.7"
      />
    </svg>
  );
}

export function OrbrinEmptyIllustration({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-24 w-32 select-none", className)}
    >
      <circle
        cx="80"
        cy="60"
        r="46"
        stroke="var(--border)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle
        cx="80"
        cy="60"
        r="30"
        fill="#C08552"
        fillOpacity="0.16"
        stroke="#8C5A3C"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <rect
        x="46"
        y="40"
        width="68"
        height="42"
        rx="10"
        fill="var(--card)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />
      <rect x="56" y="51" width="32" height="5" rx="2.5" fill="#C08552" />
      <rect
        x="56"
        y="62"
        width="48"
        height="4"
        rx="2"
        fill="#8C5A3C"
        fillOpacity="0.6"
      />
      <rect
        x="56"
        y="70"
        width="36"
        height="4"
        rx="2"
        fill="var(--muted-foreground)"
        fillOpacity="0.45"
      />
      <circle cx="114" cy="34" r="5" fill="#C08552" />
      <circle cx="42" cy="84" r="3.5" fill="#8C5A3C" />
    </svg>
  );
}

/** Custom SVG Architectural Hierarchy Diagram for Problem vs Solution */
export function OrbrinHierarchyDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-auto w-full select-none", className)}
    >
      <defs>
        <linearGradient id="orbrin-path-grad" x1="0" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C5A3C" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#C08552" />
          <stop offset="100%" stopColor="#4B2E2B" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Traceable Connection Curves */}
      <path
        d="M90 140 C150 140, 155 72, 215 72"
        stroke="url(#orbrin-path-grad)"
        strokeWidth="2"
        strokeDasharray="6 4"
        className="orbrin-svg-flow"
      />
      <path
        d="M90 140 C150 140, 155 208, 215 208"
        stroke="url(#orbrin-path-grad)"
        strokeWidth="2"
        strokeDasharray="6 4"
        className="orbrin-svg-flow"
      />
      <path
        d="M345 72 C400 72, 405 140, 460 140"
        stroke="url(#orbrin-path-grad)"
        strokeWidth="2"
      />
      <path
        d="M345 208 C400 208, 405 140, 460 140"
        stroke="url(#orbrin-path-grad)"
        strokeWidth="2"
      />

      {/* Node 1: Organization */}
      <g transform="translate(20 106)">
        <rect width="92" height="68" rx="16" fill="var(--card)" stroke="var(--border)" strokeWidth="1.2" />
        <circle cx="46" cy="26" r="10" fill="#C08552" fillOpacity="0.2" stroke="#C08552" strokeWidth="1.5" />
        <circle cx="46" cy="26" r="4" fill="#C08552" />
        <rect x="20" y="46" width="52" height="6" rx="3" fill="var(--foreground)" fillOpacity="0.8" />
      </g>

      {/* Node 2A: Teams & Roles */}
      <g transform="translate(215 38)">
        <rect width="130" height="68" rx="16" fill="var(--card)" stroke="#C08552" strokeOpacity="0.45" strokeWidth="1.3" />
        <circle cx="34" cy="28" r="8" fill="#4B2E2B" />
        <circle cx="48" cy="28" r="8" fill="#8C5A3C" />
        <circle cx="62" cy="28" r="8" fill="#C08552" />
        <rect x="22" y="46" width="84" height="6" rx="3" fill="var(--foreground)" fillOpacity="0.8" />
      </g>

      {/* Node 2B: Projects & Sprints */}
      <g transform="translate(215 174)">
        <rect width="130" height="68" rx="16" fill="var(--card)" stroke="#8C5A3C" strokeOpacity="0.45" strokeWidth="1.3" />
        <rect x="22" y="20" width="86" height="8" rx="4" fill="#C08552" fillOpacity="0.25" />
        <rect x="22" y="20" width="58" height="8" rx="4" fill="#C08552" />
        <rect x="22" y="44" width="70" height="6" rx="3" fill="var(--foreground)" fillOpacity="0.75" />
      </g>

      {/* Node 3: Delivered Tasks */}
      <g transform="translate(446 106)">
        <rect width="94" height="68" rx="16" fill="#4B2E2B" stroke="#C08552" strokeWidth="1.5" />
        <path d="M36 32 L43 39 L58 24" stroke="#FFF8F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="24" y="48" width="46" height="5" rx="2.5" fill="#C08552" />
      </g>
    </svg>
  );
}

/** Custom SVG Sprint Cadence Wave for Workflow Section */
export function OrbrinSprintWave({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 960 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-auto w-full select-none", className)}
    >
      <path
        d="M24 64 C160 14, 290 112, 480 60 C670 8, 800 106, 936 56"
        stroke="#C08552"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="6 6"
        className="orbrin-svg-flow"
      />
      {[
        { cx: 120, cy: 46, r: 7, fill: "#C08552" },
        { cx: 360, cy: 76, r: 7, fill: "#8C5A3C" },
        { cx: 600, cy: 40, r: 7, fill: "#C08552" },
        { cx: 840, cy: 72, r: 7, fill: "#4B2E2B" },
      ].map((dot) => (
        <g key={dot.cx}>
          <circle cx={dot.cx} cy={dot.cy} r="14" fill={dot.fill} fillOpacity="0.14" />
          <circle cx={dot.cx} cy={dot.cy} r={dot.r} fill={dot.fill} stroke="var(--background)" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}
