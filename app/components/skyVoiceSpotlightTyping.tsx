import { SkyVoiceSpotlightTypingInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// "Sky is replying" dots; hidden by default and shown by the spotlight's GSAP timeline before each Sky line
function SkyVoiceSpotlightTyping({ className }: SkyVoiceSpotlightTypingInterface) {
  return (
    <li
      aria-hidden="true"
      data-spotlight-typing
      className={twMerge(
        "skyai-voice-spotlight-typing hidden w-fit items-center gap-1.5 rounded-2xl rounded-tl-md bg-(--cta-button-background)/60 px-4 py-3.5",
        className,
      )}>
      {[0, 0.15, 0.3].map((delay) => (
        <span
          key={delay}
          className="size-1.5 rounded-full bg-(--root-white-color)"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </li>
  );
}

export default SkyVoiceSpotlightTyping;
