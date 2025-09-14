import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 40"
      width="150"
      height="30"
      {...props}
    >
      <text
        x="10"
        y="28"
        fontFamily="'PT Sans', sans-serif"
        fontSize="24"
        fontWeight="bold"
        fill="currentColor"
        className="text-sidebar-foreground"
      >
        WellnessFlow
        <tspan fill="currentColor" className="text-primary" opacity="0.8"> Lite</tspan>
      </text>
    </svg>
  );
}
