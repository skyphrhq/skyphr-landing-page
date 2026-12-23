import { SkyVoiceHoursBarInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

const DAY_MINUTES = 24 * 60;
const toPercent = (minutes: number) => `${(minutes / DAY_MINUTES) * 100}%`;

// One block of combined hours on the 24-hour track: a single rounded bar in the contact's colour (periwinkle), with
// the stretches the team hours cover filled in brand blue. Clipped to the block, so the colours meet in a clean edge
function SkyVoiceHoursBar({ range, teamRanges, className }: SkyVoiceHoursBarInterface) {
  const [start, end] = range;
  const length = end - start;
  const teamParts = teamRanges
    .map<[number, number]>(([teamStart, teamEnd]) => [Math.max(teamStart, start), Math.min(teamEnd, end)])
    .filter(([partStart, partEnd]) => partEnd > partStart);

  return (
    <span
      data-hours-bar
      className={twMerge(
        "absolute inset-y-1.5 origin-left overflow-hidden rounded-md bg-(--skyai-voice-haze)",
        className,
      )}
      style={{ left: toPercent(start), width: toPercent(length) }}>
      {teamParts.map(([partStart, partEnd]) => (
        <span
          key={`${partStart}-${partEnd}`}
          className="absolute inset-y-0 bg-(--cta-button-background)"
          style={{
            left: `${((partStart - start) / length) * 100}%`,
            width: `${((partEnd - partStart) / length) * 100}%`,
          }}
        />
      ))}
    </span>
  );
}

export default SkyVoiceHoursBar;
