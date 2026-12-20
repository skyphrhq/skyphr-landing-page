"use client";
import CTAButton from "@/app/components/common/ctaButton";
import SkyVoiceSpotlightBookedTicket from "@/app/components/skyVoiceSpotlightBookedTicket";
import SkyVoiceSpotlightBubble from "@/app/components/skyVoiceSpotlightBubble";
import SkyVoiceSpotlightOrb from "@/app/components/skyVoiceSpotlightOrb";
import SkyVoiceSpotlightTyping from "@/app/components/skyVoiceSpotlightTyping";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { COMMON_BORDER_RADIUS, MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { SkyVoiceSpotlightCardInterface } from "@/app/utils/interface/common.interface";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// Time a line stays on screen before the next one: a short pause plus roughly reading speed
const READ_TIME = (text: string) => 0.9 + text.length * 0.028;

// Sky spotlight (home "Our Products" section): the pitch and the "book a demo" CTA on the left, a live call on the right that plays
// the booking half of the demo call on a loop (Sky types, replies, the consultation gets booked). One GSAP master
// timeline drives the call; it pauses off screen and in background tabs. With reduced motion the whole call is
// simply shown, still
function SkyVoiceSpotlightCard({ data, className }: SkyVoiceSpotlightCardInterface) {
  const cardRef = useRef<HTMLDivElement>(null);
  const transcriptRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      const transcript = transcriptRef.current;
      if (!card || !transcript) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(card, {
          autoAlpha: 0,
          y: 80,
          scale: 0.96,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });

        const steps = gsap.utils.toArray<HTMLElement>("[data-spotlight-step]", transcript);
        const typing = transcript.querySelector<HTMLElement>("[data-spotlight-typing]");
        const call = gsap.timeline({ repeat: -1, repeatDelay: 0.4, paused: true });

        call.set(steps, { display: "none", autoAlpha: 0, y: 14 });
        call.set(transcript, { autoAlpha: 1 });
        steps.forEach((step) => {
          if (step.dataset.speaker === "sky" && typing) {
            call.set(typing, { display: "flex", autoAlpha: 0 });
            call.to(typing, { autoAlpha: 1, duration: 0.2 });
            call.to({}, { duration: 0.9 });
            call.set(typing, { display: "none" });
          }
          call.set(step, { display: "flex" });
          call.to(step, {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: step.dataset.speaker === "none" ? "back.out(1.6)" : "power3.out",
          });
          call.to({}, { duration: step.dataset.speaker === "none" ? 3.2 : READ_TIME(step.textContent ?? "") });
        });
        call.to(transcript, { autoAlpha: 0, duration: 0.5 });

        const trigger = ScrollTrigger.create({
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive && !document.hidden ? call.play() : call.pause()),
        });
        const handleVisibility = () => (document.hidden || !trigger.isActive ? call.pause() : call.play());
        document.addEventListener("visibilitychange", handleVisibility);

        return () => document.removeEventListener("visibilitychange", handleVisibility);
      });
    },
    { scope: cardRef },
  );

  const [primaryCta, ...otherCtas] = data.ctas;

  return (
    <div
      ref={cardRef}
      className={twMerge(
        "relative bg-linear-to-br from-(--skyai-voice-periwinkle)/70 via-(--skyai-night-end)/40 to-(--skyai-voice-haze)/60 p-px shadow-2xl shadow-(color:--skyai-navy)/30 overflow-hidden",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <div
        className={twMerge(
          "relative overflow-hidden  bg-linear-to-br from-(--skyai-night-start) via-(--skyai-navy) to-(--skyai-night-end) ",
          COMMON_BORDER_RADIUS,
        )}>
        <div aria-hidden="true" className="skyai-voice-spotlight-grid absolute inset-0" />
        <span
          aria-hidden="true"
          className="absolute -bottom-40 -left-32 size-96 rounded-full bg-(--skyai-voice-indigo)/40 blur-3xl"
        />

        <div className="relative grid grid-cols-[minmax(0,1fr)] gap-10 p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12 xl:p-14">
          {/* Pitch */}
          <div className="flex flex-col items-start text-left">
            <h2
              className={twMerge(
                "flex flex-col font-instrument-sans font-bold leading-[1.05] tracking-tight text-(--root-white-color)",
                "text-[24px] md:text-[28px] lg:text-[30px] xmd:text-[42px] xl:text-[45px] 2xl:text-[50px]",
                MOBILE_TITLE_FLOW.HEADING,
              )}>
              {data.title.map((row, rowIndex) => (
                <span key={rowIndex} className={twMerge("block", MOBILE_TITLE_FLOW.ROW)}>
                  {row.map((chunk, index) => (
                    <span
                      key={index}
                      className={twMerge(
                        chunk.variant === "italic" &&
                          "bg-linear-to-r from-(--skyai-periwinkle-light) via-(--skyai-voice-periwinkle) to-(--skyai-voice-haze) bg-clip-text pr-[0.12em] font-playfair-display italic text-transparent",
                      )}>
                      {chunk.text.trim()}{" "}
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            <p className="max-w-xl pt-5 font-inter text-base leading-7 text-pretty text-(--text-white-color)/80 lg:text-lg lg:leading-8">
              {data.description}
            </p>

            <div className="flex w-full flex-col gap-3 pt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {primaryCta && (
                <CTAButton
                  btnStyle={primaryCta.variant}
                  href={primaryCta.href}
                  target={primaryCta.target}
                  rel={primaryCta.rel}
                  className="w-full min-w-0 sm:w-fit sm:min-w-[270px]">
                  {primaryCta.label}
                </CTAButton>
              )}
              {otherCtas.map((cta) => (
                <CTAButton
                  key={cta.label}
                  btnStyle={cta.variant}
                  href={cta.href}
                  target={cta.target}
                  rel={cta.rel}
                  className="w-full min-w-0 sm:w-fit">
                  {cta.label}
                </CTAButton>
              ))}
            </div>

            <Link
              href={data.pageLink.href}
              title={data.pageLink.label}
              className="group/link mt-6 inline-flex items-center gap-2 rounded-full font-instrument-sans text-sm font-semibold text-(--skyai-periwinkle-light) transition-colors duration-200 hover:text-(--root-white-color) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--skyai-periwinkle-light)">
              {data.pageLink.label}
              <LuArrowRight
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/link:translate-x-1"
              />
            </Link>
          </div>

          {/* Live call */}
          <div className="relative rounded-3xl border border-(--root-white-color)/10 bg-(--root-white-color)/5 p-4 shadow-2xl shadow-(color:--root-black-color)/30 backdrop-blur-md sm:p-6">
            <SkyVoiceSpotlightOrb sky={data.sky} liveLabel={data.liveLabel} />
            <div className="my-5 h-px bg-linear-to-r from-transparent via-(--root-white-color)/15 to-transparent" />
            <ol
              ref={transcriptRef}
              aria-label={`${data.liveLabel}: ${data.sky.name}`}
              className="skyai-voice-spotlight-fade flex h-88 flex-col justify-end gap-3 overflow-hidden sm:h-96">
              {data.script.map((line, index) => (
                <SkyVoiceSpotlightBubble
                  key={index}
                  line={line}
                  name={line.speaker === "sky" ? data.sky.name : data.caller.name}
                />
              ))}
              <SkyVoiceSpotlightBookedTicket data={data.booked} />
              <SkyVoiceSpotlightTyping />
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkyVoiceSpotlightCard;
