"use client";
import BlogListingCard from "@/app/components/blogListingCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING, MOBILE_TITLE_FLOW } from "@/app/utils/constants/common.constant";
import { BlogListingSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { Fragment, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { twMerge } from "tailwind-merge";

function BlogListingSection({ data, posts, classNames }: BlogListingSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const cardElements = gsap.utils.toArray(".reveal-animation");
      const cardAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: containerRef.current, start: "top 80%" });
      gsap.fromTo(cardElements, cardAnimation.FROM, cardAnimation.TO);
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className={twMerge("relative w-full h-auto bg-(--root-white-color)", COMMON_SECTION_PADDING, classNames)}>
      <div className="pt-10!">
        <div className="skyphr-container">
          {/* The listing title is the page's only <h1>; CommonSectionHeader renders <h2> rows, so it isn't reused here */}
          <div className="w-full flex flex-col items-center text-center pb-10 md:pb-15">
            <h1 className="font-instrument-sans text-4xl lg:text-5xl xl:text-[62px] 2xl:text-[72px] font-bold text-(--text-main-color)">
              {data.header.title.map((titleRow, rowIndex) => (
                <Fragment key={rowIndex}>
                  <span className={twMerge("flex flex-wrap items-center justify-center gap-2 lg:gap-4", MOBILE_TITLE_FLOW.ROW)}>
                    {/* The trailing " " is invisible between flex items but keeps real word spaces in the HTML for SEO */}
                    {titleRow.map((chunk, index) => (
                      <Fragment key={index}>
                        <span
                          className={twMerge(
                            chunk.variant === "italic" && "italic font-playfair-display text-(--cta-button-background)",
                            chunk.variant === "italic" && MOBILE_TITLE_FLOW.ITALIC_SPACE,
                            chunk.classNames,
                          )}>
                          {chunk.text.trim()}
                        </span>{" "}
                      </Fragment>
                    ))}
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            {data.header.description?.map((description, index) => (
              <p
                key={index}
                className="max-w-2xl pt-4 text-pretty font-inter text-sm sm:text-base lg:text-lg text-(--text-secondary-color)">
                {description.map((chunk) => chunk.text).join(" ")}
              </p>
            ))}
            {data.publicationLink && (
              <a
                href={data.publicationLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 rounded-sm font-inter text-sm font-medium text-(--cta-button-background) underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background) sm:text-base">
                {data.publicationLink.label}
                <FiArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>

          {posts.length ? (
            <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
              {posts.map((post) => (
                <BlogListingCard
                  key={post.slug}
                  data={post}
                  readMoreLabel={data.readMoreLabel}
                  featuredLabel={data.featuredLabel}
                />
              ))}
            </div>
          ) : (
            <p className="text-center font-inter text-base text-(--text-secondary-color)">{data.emptyStateLabel}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default BlogListingSection;
