"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ variant = "light", size = "md", className }: LogoProps) {
  const color = variant === "light" ? "#FAFAF8" : "#0A0A0A";
  const accent = "#D4581A";
  const green = "#2A7A3B";

  const scales = { sm: 0.6, md: 1, lg: 1.4 };
  const s = scales[size];
  const w = Math.round(220 * s);
  const h = Math.round(52 * s);

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 220 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="MT Cruz Flooring"
    >
      {/* Floor plank mark — 3 parallel diagonal stripes suggesting hardwood planks */}
      <g>
        {/* Plank 1 */}
        <rect x="0" y="8" width="28" height="5" rx="1" fill={accent} transform="rotate(-12 0 8)" />
        {/* Plank 2 */}
        <rect x="0" y="18" width="28" height="5" rx="1" fill={color} opacity="0.85" transform="rotate(-12 0 18)" />
        {/* Plank 3 */}
        <rect x="0" y="28" width="28" height="5" rx="1" fill={green} transform="rotate(-12 0 28)" />
        {/* End cap — vertical bar */}
        <rect x="31" y="4" width="2.5" height="42" rx="1" fill={color} opacity="0.3" />
      </g>

      {/* Wordmark */}
      <text
        x="42"
        y="28"
        fontFamily="var(--font-dm-sans), DM Sans, system-ui, sans-serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="0.04em"
        fill={color}
        dominantBaseline="middle"
      >
        MT CRUZ
      </text>

      {/* Sub-label */}
      <text
        x="43"
        y="44"
        fontFamily="var(--font-dm-sans), DM Sans, system-ui, sans-serif"
        fontWeight="400"
        fontSize="9.5"
        letterSpacing="0.22em"
        fill={color}
        opacity="0.55"
        dominantBaseline="middle"
      >
        FLOORING
      </text>

      {/* Orange accent dot after FLOORING */}
      <circle cx="108" cy="44" r="2" fill={accent} />
    </svg>
  );
}
