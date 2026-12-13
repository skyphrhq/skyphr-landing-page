import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { PortfolioProjectCardInterface } from "@/app/utils/interface/common.interface";
import Image from "next/image";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { twMerge } from "tailwind-merge";

function PortfolioProjectCard({ data, ctaLabel, className }: PortfolioProjectCardInterface) {
  return (
    // The whole card is one link to the case study, so there is no nested button inside it
    <Link
      href={`/portfolio/${data.slug}`}
      title={data.title}
      className={twMerge(
        "portfolio-project-card group/portfolio-card self-stretch flex flex-col overflow-hidden border border-(--border-color) bg-(--root-white-color) transition-colors duration-300 hover:border-(--cta-button-background) focus-visible:outline-2 focus-visible:outline-(--cta-button-background)",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <div className="relative w-full aspect-16/10 overflow-hidden bg-(--about-us-card-bg)">
        <Image
          src={data.image.imagePath}
          alt={data.image.alt}
          title={data.image.alt}
          width={data.image.width}
          height={data.image.height}
          loading={data.image.loading || "lazy"}
          sizes="(min-width: 768px) 50vw, 100vw"
          className={twMerge(
            "w-full h-full object-cover object-top transition-transform duration-500 group-hover/portfolio-card:scale-105",
            data.image.className,
          )}
        />
      </div>

      <div className="grow flex flex-col gap-3 p-5 md:p-7">
        <span className="font-inter text-xs font-semibold tracking-wide text-(--cta-button-background) md:text-sm">
          {data.category}
        </span>
        <h3 className="font-instrument-sans text-xl font-bold leading-tight text-(--text-main-color) lg:text-2xl">
          {data.title}
        </h3>
        <p className="font-inter text-sm leading-relaxed text-(--text-secondary-color) md:text-base">
          {data.description}
        </p>

        <ul className="flex flex-wrap gap-2 pt-2">
          {data.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-(--border-color) bg-(--about-us-card-bg) px-3 py-1 font-inter text-xs font-medium text-(--text-main-color)">
              {technology}
            </li>
          ))}
        </ul>

        <span className="mt-auto pt-4 flex items-center gap-1 border-t border-(--border-color) font-instrument-sans text-sm font-semibold text-(--cta-button-background) md:text-base">
          {ctaLabel}
          <GoArrowUpRight
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/portfolio-card:translate-x-0.5 group-hover/portfolio-card:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

export default PortfolioProjectCard;
