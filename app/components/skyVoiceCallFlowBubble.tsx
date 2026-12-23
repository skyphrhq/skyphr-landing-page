import { SkyVoiceCallFlowBubbleInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

function SkyVoiceCallFlowBubble({ message, delay, className }: SkyVoiceCallFlowBubbleInterface) {
  const isSky = message.speaker === "sky";

  return (
    <div
      data-flow-delay={delay}
      className={twMerge(
        "relative max-w-[92%] rounded-[18px] px-4 py-3 font-instrument-sans text-sm leading-[1.55] sm:rounded-[20px] sm:px-4.5 sm:py-3.5 sm:text-[15px]",
        isSky
          ? "skyai-voice-bubble-sky self-end rounded-br-md text-(--root-white-color)"
          : "self-start rounded-bl-md bg-(--skyai-navy)/5 text-(--text-main-color)",
        className,
      )}>
      <span className="mb-1 block text-xs font-semibold opacity-70">{message.name}</span>
      {message.text}
    </div>
  );
}

export default SkyVoiceCallFlowBubble;
