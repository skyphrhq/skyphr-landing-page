"use client";
import SkyVoiceBookedCard from "@/app/components/skyVoiceBookedCard";
import SkyVoiceLiveCallLine from "@/app/components/skyVoiceLiveCallLine";
import SkyVoiceLiveCallTyping from "@/app/components/skyVoiceLiveCallTyping";
import SkyVoiceWaveBars from "@/app/components/skyVoiceWaveBars";
import { SKY_VOICE_ORB_VIDEO } from "@/app/utils/constants/common.constant";
import { PrefersReducedMotion, SubscribeReducedMotion } from "@/app/utils/helpers/helper";
import { SkyVoiceLiveCallCardInterface } from "@/app/utils/interface/common.interface";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { twMerge } from "tailwind-merge";

// Typing dots before each Sky line, then the line stays roughly as long as it takes to read
const TYPING_MS = 900;
const READ_MS = (text: string) => Math.min(4200, 900 + text.length * 30);
const BOOKED_HOLD_MS = 3800;

// Hero demo call: plays the scripted call on a loop (Sky types, then replies; the booking card lands at the end),
// in the language picked below. The newest line sits at the bottom and older ones fade out at the top.
// Plays only while on screen and in a visible tab; reduced motion shows the whole call, still.
// Switching language restarts the call in that language
function SkyVoiceLiveCallCard({ data, className }: SkyVoiceLiveCallCardInterface) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { languages } = data;
  const [languageCode, setLanguageCode] = useState(languages.defaultCode);
  const [visibleCount, setVisibleCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const isStill = useSyncExternalStore(SubscribeReducedMotion, PrefersReducedMotion, () => false);

  const language = languages.options.find((option) => option.code === languageCode) ?? languages.options[0];
  const script = language.script;

  // Play only while the card is on screen and the tab is visible; reduced motion shows the finished call
  useEffect(() => {
    const card = cardRef.current;
    if (!card || isStill) return;
    let isInView = false;
    const update = () => setIsPlaying(isInView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      update();
    });
    observer.observe(card);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [isStill]);

  // The call itself: one timer chain, cancelled and restarted on pause or language change
  useEffect(() => {
    if (!isPlaying || isStill) return;
    let timer: ReturnType<typeof setTimeout>;
    let isCancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms);
      });

    const play = async () => {
      while (!isCancelled) {
        setVisibleCount(0);
        setIsBooked(false);
        await wait(500);
        for (let index = 0; index < script.length && !isCancelled; index++) {
          if (script[index].speaker === "sky") {
            setIsTyping(true);
            await wait(TYPING_MS);
            if (isCancelled) return;
            setIsTyping(false);
          }
          setVisibleCount(index + 1);
          await wait(READ_MS(script[index].text));
        }
        if (isCancelled) return;
        setIsBooked(true);
        await wait(BOOKED_HOLD_MS);
      }
    };
    play();

    return () => {
      isCancelled = true;
      clearTimeout(timer);
      setIsTyping(false);
    };
  }, [isPlaying, isStill, script]);

  const lineCount = isStill ? script.length : visibleCount;
  const showBooked = isStill || isBooked;
  const lastLine = script[lineCount - 1];
  const isSkySpeaking = isTyping || (!showBooked && lastLine?.speaker === "sky");
  const names = { sky: data.sky.name, caller: data.caller.name };

  return (
    <div
      ref={cardRef}
      className={twMerge("skyai-voice-console flex w-full flex-col overflow-hidden rounded-[28px]", className)}>
      <div className="flex items-center gap-3 border-b px-5 py-4 skyai-voice-line-border">
        <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-1 ring-(--skyai-lavender-border)">
          {SKY_VOICE_ORB_VIDEO.poster ? (
            <Image
              src={SKY_VOICE_ORB_VIDEO.poster}
              alt=""
              fill
              sizes="44px"
              className="skyai-voice-orb-video scale-125 object-cover"
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-instrument-sans text-base font-semibold text-(--text-main-color)">{data.sky.name}</p>
          <p className="truncate font-inter text-xs text-(--skyai-voice-muted)">{data.sky.role}</p>
        </div>
        <SkyVoiceWaveBars tone="sky" isActive={isSkySpeaking && !isStill} className="mt-0 h-5" />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-(--skyai-voice-success-bg) px-2.5 py-1 font-inter text-[11px] font-semibold text-(--skyai-voice-success-text)">
          <span
            aria-hidden="true"
            className="skyai-voice-blink size-1.5 rounded-full bg-(--skyai-voice-green-bright)"
          />
          {data.statusLabels.live}
        </span>
      </div>

      <div className="skyai-voice-stage relative h-95 sm:h-100">
        <ol
          aria-label={data.transcript.title}
          className="skyai-voice-spotlight-fade absolute inset-0 flex flex-col justify-end gap-3 overflow-hidden px-5 pt-10 pb-5">
          {script.slice(0, lineCount).map((line, index) => (
            <SkyVoiceLiveCallLine
              key={`${language.code}-${index}`}
              line={line}
              name={names[line.speaker]}
              lang={language.code}
            />
          ))}
          {isTyping ? <SkyVoiceLiveCallTyping /> : null}
          {showBooked ? (
            <li className="pt-1">
              <SkyVoiceBookedCard data={language.booked} lang={language.code} />
            </li>
          ) : null}
        </ol>
      </div>

      <div className="flex flex-col gap-3 border-t px-5 py-4 skyai-voice-line-border">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={languages.label}>
          <span className="mr-1 font-inter text-xs font-medium text-(--skyai-voice-muted)">{languages.label}</span>
          {languages.options.map((option) => {
            const isSelected = option.code === language.code;
            return (
              <button
                key={option.code}
                type="button"
                lang={option.code}
                aria-pressed={isSelected}
                onClick={() => setLanguageCode(option.code)}
                className={twMerge(
                  "cursor-pointer rounded-full px-3 py-1.5 font-instrument-sans text-xs font-medium transition-[background-color,color,scale] duration-150 ease-out active:scale-[0.96]",
                  isSelected
                    ? "bg-(--text-main-color) text-(--root-white-color)"
                    : "bg-(--root-white-color) text-(--text-main-color) ring-1 ring-(--skyai-lavender-border) hover:bg-(--skyai-lavender-soft)",
                )}>
                {option.label}
              </button>
            );
          })}
        </div>
        <Link
          href={languages.demoLink.href}
          target={languages.demoLink.target}
          rel={languages.demoLink.rel}
          className="font-inter text-xs text-(--skyai-voice-muted) underline decoration-(--skyai-voice-idle) underline-offset-2 transition-colors hover:text-(--cta-button-background)">
          {languages.demoLink.label}
        </Link>
      </div>
    </div>
  );
}

export default SkyVoiceLiveCallCard;
