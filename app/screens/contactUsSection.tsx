"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import CommonContactUsForm from "@/app/components/commonContatcUsForm";

import SkyphrWhiteIcon from "@/app/assets/logo/skyphr-icon-white-logo.webp";

import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import {
  COMMON_BORDER_RADIUS,
  COMMON_SECTION_PADDING,
  COMPACT_SECTION_HEADING_CLASS,
} from "@/app/utils/constants/common.constant";
import { ContactUsSectionDataInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

function ContactUsSection({ data, classNames, headingSize = "DEFAULT" }: ContactUsSectionDataInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (containerRef.current) {
        const titleSec = gsap.utils.toArray(".reveal-text-animation");
        const { FROM, TO } = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: containerRef.current });
        gsap.fromTo(titleSec, FROM, TO);

        const cards = gsap.utils.toArray(".contact-card");
        gsap.fromTo(cards, FROM, TO);
      }
    },
    { scope: containerRef },
  );

  return (
    <div className={twMerge("w-full h-full bg-(--about-us-card-bg) font-inter", COMMON_SECTION_PADDING, classNames)}>
      <div className="skyphr-container" ref={containerRef}>
        <CommonSectionHeader
          header={data?.header}
          headerParentClass={headingSize === "COMPACT" ? COMPACT_SECTION_HEADING_CLASS : undefined}
        />
        <div className="w-full xl:max-w-[80%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative items-stretch">
            <div className="flex flex-col md:flex-row lg:flex-col items-stretch lg:items-start justify-stretch gap-8">
              <div
                className={twMerge(
                  "contact-card bg-linear-to-br from-[#3846da] via-[#4f5de8] to-[#6d7bfa] w-full p-6 xl:p-10 xl:px-14 lg:h-1/2 grow relative group overflow-hidden",
                  COMMON_BORDER_RADIUS,
                )}>
                <div className="w-full h-full flex flex-col items-start justify-center">
                  <div className="mb-5 md:mb-10">
                    <p className="text-(--text-white-color) font-inter text-base mb-2 font-medium">Email Us</p>
                    <a
                      href="mailto:sales@skyphr.com"
                      title="Email sales@skyphr.com"
                      className="text-xl md:text-2xl lg:text-3xl font-semibold hover:underline font-instrument-sans text-(--text-white-color)">
                      sales@skyphr.com
                    </a>
                  </div>

                  <div>
                    <p className="text-(--text-white-color) font-inter text-base mb-4 font-medium">Call Us</p>
                    <div className="flex flex-col gap-3">
                      <a
                        href="tel:+919274829076"
                        title="Call Skyphr India"
                        className="text-lg md:text-xl lg:text-2xl font-semibold hover:underline font-instrument-sans text-(--text-white-color)">
                        India: +91 92748 29076
                      </a>
                    </div>
                  </div>
                </div>
                <Image
                  src={SkyphrWhiteIcon}
                  width={200}
                  height={200}
                  className="absolute right-5 bottom-[-20%] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                  alt="Skyphr logo"
                  title="Skyphr logo"
                />
              </div>

              <div
                className={twMerge(
                  "contact-card bg-(--root-white-color) w-full p-6 xl:p-10 xl:px-14 border border-(--border-color) grow lg:h-1/2 relative overflow-hidden",
                  COMMON_BORDER_RADIUS,
                )}>
                <div className="w-full h-full flex flex-col items-start justify-center gap-10">
                  <div className="flex flex-col justify-between gap-8">
                    <h3 className="font-bold text-(--text-main-color) text-xl md:text-2xl font-instrument-sans">
                      Our Offices
                    </h3>
                    <div className="flex flex-col items-start justify-start gap-6">
                      <div className="w-full sm:max-w-[65%]">
                        <p className="font-semibold text-base md:text-lg text-(--text-main-color)">India</p>

                        <p className="text-sm text-(--text-secondary-color)">
                          A-568, Money Plant High St, Gota, Ahmedabad, Gujarat 382470, India
                        </p>
                      </div>

                      <div className="w-full sm:max-w-[65%]">
                        <p className="font-semibold text-base md:text-lg text-(--text-main-color)">Canada</p>
                        <p className="text-sm text-(--text-secondary-color)">
                          314 Equestrian Way Unit-6, Cambridge, ON N3E 0E4
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={twMerge(
                "contact-card bg-(--root-white-color) border border-(--border-color) p-4 md:p-8 h-full relative",
                COMMON_BORDER_RADIUS,
              )}>
              <CommonContactUsForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUsSection;
