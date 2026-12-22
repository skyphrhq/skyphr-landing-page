import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { FormatBlogDate } from "@/app/utils/helpers/helper";
import { BlogListingCardInterface } from "@/app/utils/interface/common.interface";
import Image from "next/image";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { twMerge } from "tailwind-merge";

function BlogListingCard({ data, readMoreLabel, featuredLabel, isPriority = false, className }: BlogListingCardInterface) {
  const { listing } = data;
  const displayDate = FormatBlogDate(data.publishedAt);

  return (
    // The whole card is one link, so there is no nested button inside it
    <Link
      href={`/blog/${data.slug}`}
      title={listing.title}
      className={twMerge(
        "group/blog-card self-stretch flex flex-col overflow-hidden bg-(--root-white-color) border border-(--border-color) transition-colors duration-300 hover:border-(--cta-button-background) focus-visible:outline-2 focus-visible:outline-(--cta-button-background) reveal-animation",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <div className="relative w-full aspect-1200/630 overflow-hidden bg-(--about-us-card-bg)">
        <Image
          src={listing.image.url}
          alt={listing.image.alt || listing.title}
          title={listing.image.alt || listing.title}
          width={listing.image.width}
          height={listing.image.height}
          // Without sizes, next/image serves the full 1200px file to a ~500px card. Covers both grids:
          // /blog (1 → 2 → 3 cols) and the home Insights row (85% → 60% → 3 cols); 3-col cards cap at ~500px
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 60vw, 500px"
          loading={isPriority ? "eager" : "lazy"}
          fetchPriority={isPriority ? "high" : undefined}
          className="w-full h-full object-cover transition-transform duration-500 group-hover/blog-card:scale-105"
        />
        {listing.isFeatured && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-(--root-white-color) font-inter text-xs font-semibold text-(--cta-button-background)">
            {featuredLabel}
          </span>
        )}
      </div>

      <div className="grow flex flex-col gap-4 p-5 md:p-6">
        <h2 className="font-instrument-sans text-xl lg:text-2xl font-bold leading-tight text-(--text-main-color)">
          {listing.title}
        </h2>
        <p className="font-inter text-sm leading-relaxed text-(--text-secondary-color) line-clamp-3">
          {listing.description}
        </p>

        {/* Read-more keeps its width (no wrap); author + date take the rest and wrap only between name and date */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-(--border-color)">
          <span className="min-w-0 font-inter text-xs leading-relaxed text-(--text-secondary-color)">
            <span className="whitespace-nowrap">{listing.authorName}</span>
            {displayDate && (
              <>
                <span aria-hidden="true"> · </span>
                <time dateTime={data.publishedAt} className="whitespace-nowrap">
                  {displayDate}
                </time>
              </>
            )}
          </span>
          <span className="shrink-0 whitespace-nowrap flex items-center gap-1 font-instrument-sans text-sm font-semibold text-(--cta-button-background)">
            {readMoreLabel}
            <GoArrowUpRight className="transition-transform duration-300 group-hover/blog-card:translate-x-0.5 group-hover/blog-card:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default BlogListingCard;
