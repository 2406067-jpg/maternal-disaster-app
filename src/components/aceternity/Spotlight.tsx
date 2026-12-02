import * as React from "react";

import { cn } from "@/lib/utils";

export interface SpotlightProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tailwind classes applied to the outer wrapper. */
  className?: string;
  /** Colour of the light beam (any CSS colour / SVG `fill` value). */
  fill?: string;
  /** SVG `fillOpacity` of the beam. */
  fillOpacity?: number;
  /** Blur radius (stdDeviation) of the light. */
  blur?: number;
}

/**
 * Spotlight — Aceternity-style SVG light highlight.
 *
 * Renders a blurred elliptical beam of light behind content and animates it
 * with a pulsing effect. Place it inside a `relative` container, behind the
 * content, e.g. `<Spotlight className="-top-40 left-0" fill="#ffffff" />`.
 */
export function Spotlight({
  className,
  fill = "#ffffff",
  fillOpacity = 0.35,
  blur = 120,
  ...props
}: SpotlightProps) {
  // Unique filter id so multiple spotlights don't clash.
  const id = React.useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-0 h-[169%] w-[138%] opacity-70 animate-pulse lg:w-[84%]",
        className
      )}
      {...props}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 3787 2842"
        fill="none"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <g filter={`url(#spotlight-${id})`}>
          <ellipse
            cx="1924.71"
            cy="273.501"
            rx="1924.71"
            ry="273.501"
            transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
            fill={fill}
            fillOpacity={fillOpacity}
          />
        </g>
        <defs>
          <filter
            id={`spotlight-${id}`}
            x="0.860352"
            y="0.838989"
            width="3785.16"
            height="2840.26"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation={blur}
              result="effect1_foregroundBlur"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

export default Spotlight;
