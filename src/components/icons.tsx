// Small line icons, drawn to match the fine-line botanicals.

type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const CalendarIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

export const PinIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
);

export const HangerIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 8.5a2.2 2.2 0 1 1 2.2-2.2c0 1.2-1 1.6-2.2 2.4v1.2" />
    <path d="M12 9.9 3.4 15.6a1 1 0 0 0 .6 1.9h16a1 1 0 0 0 .6-1.9L12 9.9Z" />
  </svg>
);

export const CameraIcon = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.5-2h5.6l1.5 2h2.2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-9Z" />
    <circle cx="12" cy="13" r="3.4" />
  </svg>
);

export const ChevronIcon = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export function SkyIcon({ sky, className = "h-12 w-12" }: P & { sky: "sun" | "partly" | "cloud" | "rain" | "storm" }) {
  const sun = (
    <g className="text-buttercup">
      <circle cx="17" cy="15" r="5" />
      <path d="M17 5v2M17 23v2M7 15h2M25 15h2M10 8l1.4 1.4M22.6 20.6 24 22M10 22l1.4-1.4M22.6 9.4 24 8" />
    </g>
  );
  const cloud = <path className="text-sage" d="M12 30h15a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 12 30Z" fill="var(--color-print)" />;
  return (
    <svg viewBox="0 0 36 36" className={className} {...base}>
      {(sky === "sun" || sky === "partly") && sun}
      {sky !== "sun" && cloud}
      {sky === "rain" && <path className="text-fern" d="M15 32.5l-1 2M20 32.5l-1 2M25 32.5l-1 2" />}
      {sky === "storm" && <path className="text-buttercup" d="m20 30-2.5 4h3L19 36" />}
    </svg>
  );
}
