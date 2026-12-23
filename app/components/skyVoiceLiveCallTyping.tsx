import { SkyVoiceLiveCallTypingInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// "Sky is replying" dots, shown in the hero call card just before each Sky line
function SkyVoiceLiveCallTyping({ className }: SkyVoiceLiveCallTypingInterface) {
  return (
    <li
      aria-hidden="true"
      className={twMerge(
        "skyai-voice-spotlight-typing skyai-voice-enter flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-md bg-(--cta-button-background) px-4 py-3",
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

export default SkyVoiceLiveCallTyping;
