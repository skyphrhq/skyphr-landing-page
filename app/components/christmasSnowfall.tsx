import { CHRISTMAS_SNOWFLAKES } from "@/app/utils/constants/common.constant";
import { ChristmasSnowfallInterface } from "@/app/utils/interface/common.interface";
import { CSSProperties } from "react";
import { twMerge } from "tailwind-merge";

// Light CSS-only snowfall for the home hero. Fewer flakes on phones, none with reduced motion, hidden outside the season
function ChristmasSnowfall({ className }: ChristmasSnowfallInterface) {
  return (
    <div
      aria-hidden="true"
      className={twMerge(
        "skyphr-christmas skyphr-snowfall absolute inset-0 z-10 overflow-hidden pointer-events-none select-none",
        className,
      )}>
      {CHRISTMAS_SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="skyphr-snowflake"
          style={
            {
              "--flake-left": flake.left,
              "--flake-size": flake.size,
              "--flake-opacity": flake.opacity,
              "--flake-duration": flake.duration,
              "--flake-delay": flake.delay,
              "--flake-drift": flake.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default ChristmasSnowfall;
