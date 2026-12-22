import { ChristmasNoteInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One-line seasonal greeting (footer, 404). Hidden outside the season
function ChristmasNote({ text, className }: ChristmasNoteInterface) {
  return <p className={twMerge("skyphr-christmas font-inter text-sm font-medium", className)}>{text}</p>;
}

export default ChristmasNote;
