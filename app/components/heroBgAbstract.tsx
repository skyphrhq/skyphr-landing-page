import { twMerge } from "tailwind-merge";

function HeroBgAbstract({ className = "" }: { className?: string }) {
  return (
    <>
      <div
        aria-hidden="true"
        className={twMerge(
          "skyphr-fluted-bg w-full h-full absolute inset-0 z-10 opacity-75 pointer-events-none",
          className,
        )}
      />
      <div
        aria-hidden="true"
        className={twMerge("w-full h-full absolute inset-0 pointer-events-none", className)}
        style={{
          background: [
            "radial-gradient(ellipse 88% 68% at 50% 62%, rgba(56,70,218,0.22) 0%, rgba(105,116,226,0.16) 46%, rgba(105,116,226,0.06) 72%, transparent 92%)",
            "radial-gradient(ellipse 56% 48% at 78% 54%, rgba(105,116,226,0.17) 0%, transparent 78%)",
            "radial-gradient(ellipse 50% 44% at 24% 68%, rgba(240,84,79,0.08) 0%, transparent 78%)",
            "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(242,241,238,0.28) 48%, rgba(105,116,226,0.12) 82%, rgba(242,241,238,0.45) 100%)",
          ].join(", "),
        }}
      />
    </>
  );
}

export default HeroBgAbstract;
