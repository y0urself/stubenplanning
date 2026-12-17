import { useId } from "react";

// One SVG pattern tile per stud. Use a common scale to compare module sizes.
export function Footprint({ width, depth }: { width: number; depth: number }) {
  const studs = useId();
  const x = 4 * (width + depth);
  const y = 2 * (depth - width);

  return (
    <svg viewBox="-120 -56 240 120" aria-hidden="true">
      <defs>
        <pattern id={studs} patternUnits="userSpaceOnUse" width="1" height="1">
          <circle
            cx=".5"
            cy=".5"
            r=".3"
            fill="white"
            stroke="currentColor"
            strokeWidth=".1"
          />
        </pattern>
      </defs>
      <g
        transform={`translate(${-x / 2} ${-y / 2})`}
        stroke="currentColor"
        strokeLinejoin="round"
      >
        <path
          d={`M0 0 l${4 * depth} ${2 * depth} L${x} ${y} v6 l${-4 * width} ${2 * width} L0 6 Z`}
          fill="currentColor"
        />
        <path
          d={`M0 0 l${4 * depth} ${2 * depth} v6 L0 6 Z`}
          fill="white"
          fillOpacity=".4"
        />
        <g transform="matrix(4 -2 4 2 0 0)" strokeWidth=".22">
          <rect width={width} height={depth} fill="var(--plate)" />
          <rect width={width} height={depth} fill={`url(#${studs})`} />
        </g>
      </g>
    </svg>
  );
}
