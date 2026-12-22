import { ChristmasSleighInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Santa on his sleigh pulled by two reindeer, facing left (it flies right to left). One-colour silhouette
function ChristmasSleigh({ className }: ChristmasSleighInterface) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 120 40"
      className={twMerge("skyphr-christmas pointer-events-none select-none", className)}>
      <g fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Lead reindeer */}
        <ellipse cx="16" cy="20" rx="8.5" ry="4.2" stroke="none" />
        <path d="M10 18.5 6.5 12.5" strokeWidth="3" fill="none" />
        <ellipse cx="5" cy="11.5" rx="3.2" ry="2.1" stroke="none" />
        <path d="M5.5 9.5 7 4.5M6.4 6.6 9.2 5.4M4.2 9.6 3 4.8M3.4 7 1 6" strokeWidth="1.2" fill="none" />
        <path d="M10.5 22.5 6.5 28.5M13 23.5l1.5 5.5M20 23.5l-2.5 5.5M22.5 22 27 26.5M24.5 19l2.5-1.5" strokeWidth="1.6" fill="none" />
        {/* Second reindeer */}
        <ellipse cx="44" cy="21" rx="8.5" ry="4.2" stroke="none" />
        <path d="M38 19.5 34.5 13.5" strokeWidth="3" fill="none" />
        <ellipse cx="33" cy="12.5" rx="3.2" ry="2.1" stroke="none" />
        <path d="M33.5 10.5 35 5.5M34.4 7.6 37.2 6.4M32.2 10.6 31 5.8M31.4 8 29 7" strokeWidth="1.2" fill="none" />
        <path d="M38.5 23.5 34.5 29.5M41 24.5l1.5 5.5M48 24.5l-2.5 5.5M50.5 23 55 27.5M52.5 20l2.5-1.5" strokeWidth="1.6" fill="none" />
        {/* Reins */}
        <path d="M22 18.5Q30 16 36 19.5M50 19.5Q60 15 72 17" strokeWidth="0.9" fill="none" />
        {/* Sleigh with its curled runner */}
        <path d="M68 17.5h26q9 0 11-10.5h3.5q-1 19-20.5 19H73q-5 0-5-8.5Z" stroke="none" />
        <path d="M65 31.5h38q6 0 7-5M76 26v5.5M97 26v5.5" strokeWidth="1.6" fill="none" />
        {/* Santa: body, head, hat with pom, and his sack */}
        <circle cx="84" cy="13.5" r="6" stroke="none" />
        <circle cx="80.5" cy="6.2" r="3" stroke="none" />
        <path d="M77.6 5.2 82 0.8l2.6 3.4Z" stroke="none" />
        <circle cx="85.4" cy="4.6" r="1.3" stroke="none" />
        <circle cx="97" cy="11.5" r="5.2" stroke="none" />
      </g>
    </svg>
  );
}

export default ChristmasSleigh;
