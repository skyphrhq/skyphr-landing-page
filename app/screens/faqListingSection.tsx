"use client";
import FaqCategoryGroup from "@/app/components/faqCategoryGroup";
import PortfolioFilterButton from "@/app/components/portfolioFilterButton";
import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { GetNodeText } from "@/app/utils/helpers/helper";
import { FaqListingSectionInterface } from "@/app/utils/interface/section.interface";
import { useId, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

const ALL_CATEGORIES_ID = "all";

function FaqListingSection({ data, classNames }: FaqListingSectionInterface) {
  const [query, setQuery] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState(ALL_CATEGORIES_ID);
  // One open answer across all groups; ids are "<category id>:<question>" so they survive filtering
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const searchInputId = useId();

  // Question + answer text, lower-cased once: answers are JSX, so they're flattened to text for matching
  const searchableCategories = useMemo(
    () =>
      data.categories.map((category) => ({
        category,
        items: category.faqsItems.map((item) => ({
          item,
          text: `${item.question} ${GetNodeText(item.answer)}`.replace(/\s+/g, " ").toLowerCase(),
        })),
      })),
    [data.categories],
  );

  const normalizedQuery = query.trim().toLowerCase();

  // Per-category matches for the current search; the tab counts use these before the category filter is applied
  const matchingCategories = useMemo(
    () =>
      searchableCategories.map(({ category, items }) => ({
        ...category,
        faqsItems: items.filter(({ text }) => !normalizedQuery || text.includes(normalizedQuery)).map(({ item }) => item),
      })),
    [searchableCategories, normalizedQuery],
  );

  const visibleCategories = matchingCategories.filter(
    (category) =>
      category.faqsItems.length > 0 && (activeCategoryId === ALL_CATEGORIES_ID || category.id === activeCategoryId),
  );
  const totalMatches = matchingCategories.reduce((total, category) => total + category.faqsItems.length, 0);
  const visibleCount = visibleCategories.reduce((total, category) => total + category.faqsItems.length, 0);

  const handleToggle = (itemId: string) => {
    setOpenItemId((current) => (current === itemId ? null : itemId));
  };

  const handleClear = () => {
    setQuery("");
    setActiveCategoryId(ALL_CATEGORIES_ID);
  };

  return (
    <div id={data.id} className={twMerge("w-full h-auto bg-(--root-white-color) px-4 pb-20 md:pb-28", classNames)}>
      <div className="skyphr-container px-0!">
        <div className="max-w-4xl">
          <label
            htmlFor={searchInputId}
            className="block font-inter text-sm font-semibold text-(--text-main-color) md:text-base">
            {data.searchLabel}
          </label>
          <input
            id={searchInputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={data.searchPlaceholder}
            autoComplete="off"
            className={twMerge(
              "mt-2 w-full max-w-xl border border-(--border-color) bg-(--root-white-color) px-4 py-3 font-inter text-base text-(--text-main-color) placeholder:text-(--placeholder-color) focus:border-(--cta-button-background) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background)",
              COMMON_BORDER_RADIUS,
            )}
          />

          <div role="group" aria-label={data.filtersLabel} className="flex flex-wrap gap-2 pt-6 md:gap-3">
            <PortfolioFilterButton
              label={data.allCategoriesLabel}
              count={totalMatches}
              isActive={activeCategoryId === ALL_CATEGORIES_ID}
              onClick={() => setActiveCategoryId(ALL_CATEGORIES_ID)}
            />
            {matchingCategories.map((category) => (
              <PortfolioFilterButton
                key={category.id}
                label={category.label}
                count={category.faqsItems.length}
                isActive={activeCategoryId === category.id}
                onClick={() => setActiveCategoryId(category.id)}
              />
            ))}
          </div>

          <p aria-live="polite" className="sr-only">
            {data.resultsLabel.replace("{count}", String(visibleCount))}
          </p>

          {visibleCategories.length > 0 ? (
            <div className="flex flex-col gap-14 pt-12 md:gap-16 md:pt-14">
              {visibleCategories.map((category) => (
                <FaqCategoryGroup
                  key={category.id}
                  data={category}
                  openItemId={openItemId}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          ) : (
            <div
              className={twMerge(
                "mt-12 border border-(--border-color) bg-(--about-us-card-bg) p-6 md:mt-14 md:p-8",
                COMMON_BORDER_RADIUS,
              )}>
              <p className="font-instrument-sans text-xl font-bold text-(--text-main-color)">{data.emptyState.title}</p>
              <p className="pt-2 font-inter text-base text-(--text-secondary-color)">{data.emptyState.description}</p>
              <button
                type="button"
                onClick={handleClear}
                className="mt-5 cursor-pointer font-inter text-sm font-semibold text-(--cta-button-background) underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background) md:text-base">
                {data.emptyState.clearLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FaqListingSection;
