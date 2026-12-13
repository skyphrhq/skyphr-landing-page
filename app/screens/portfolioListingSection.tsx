"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import PortfolioFilterButton from "@/app/components/portfolioFilterButton";
import PortfolioProjectCard from "@/app/components/portfolioProjectCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { PortfolioListingSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

function PortfolioListingSection({ data, classNames }: PortfolioListingSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  // null = "All Projects"
  const [activeFilterId, setActiveFilterId] = useState<string | null>(null);
  // The filter animation only runs after a click, never on the first render (the scroll reveal handles that)
  const hasFilteredRef = useRef(false);

  // A filter with no project would lead to an empty grid, so it isn't offered
  const filtersWithProjects = data.filters
    .map((filter) => ({
      ...filter,
      count: data.projects.filter((project) => project.filterIds.includes(filter.id)).length,
    }))
    .filter((filter) => filter.count > 0);

  const visibleProjects = activeFilterId
    ? data.projects.filter((project) => project.filterIds.includes(activeFilterId))
    : data.projects;

  useGSAP(
    () => {
      if (!containerRef.current || !gridRef.current) return;

      const titleElements = gsap.utils.toArray(".reveal-text-animation");
      const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: containerRef.current, start: "top 70%" });
      gsap.fromTo(titleElements, titleAnimation.FROM, titleAnimation.TO);

      // The grid is revealed as one block: cards come and go with the filter, so they can't each hold a scroll tween
      const gridAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: gridRef.current, start: "top 85%" });
      gsap.fromTo(gridRef.current, gridAnimation.FROM, gridAnimation.TO);
    },
    { scope: containerRef },
  );

  useGSAP(
    () => {
      if (!hasFilteredRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          gsap.utils.toArray(".portfolio-project-card"),
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.06 },
        );
      });
    },
    { scope: gridRef, dependencies: [activeFilterId] },
  );

  const handleFilterChange = (filterId: string | null) => {
    hasFilteredRef.current = true;
    setActiveFilterId(filterId);
  };

  return (
    <div
      ref={containerRef}
      id={data.id}
      className={twMerge(
        "relative w-full h-auto scroll-mt-20 bg-(--about-us-card-bg)",
        COMMON_SECTION_PADDING,
        classNames,
      )}>
      <div className="skyphr-container">
        <CommonSectionHeader header={data.header} className="w-full! px-0! pb-8! md:pb-12!" />

        {filtersWithProjects.length > 0 && (
          // Scrolls sideways on small screens instead of wrapping into a tall block of pills
          <div
            role="group"
            aria-label={data.filtersLabel}
            className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-8 md:mx-0 md:flex-wrap md:justify-center md:px-0 md:pb-12">
            <PortfolioFilterButton
              label={data.allProjectsLabel}
              count={data.projects.length}
              isActive={activeFilterId === null}
              onClick={() => handleFilterChange(null)}
            />
            {filtersWithProjects.map((filter) => (
              <PortfolioFilterButton
                key={filter.id}
                label={filter.label}
                count={filter.count}
                isActive={activeFilterId === filter.id}
                onClick={() => handleFilterChange(filter.id)}
              />
            ))}
          </div>
        )}

        <div ref={gridRef} className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {visibleProjects.map((project) => (
            <PortfolioProjectCard key={project.slug} data={project} ctaLabel={data.ctaLabel} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortfolioListingSection;
