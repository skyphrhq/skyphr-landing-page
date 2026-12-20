import FaqCommonCard from "@/app/components/faqCommonCard";
import { FaqCategoryGroupInterface } from "@/app/utils/interface/common.interface";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

function FaqCategoryGroup({ data, openItemId, onToggle, className }: FaqCategoryGroupInterface) {
  const headingId = `${data.id}-heading`;

  return (
    <section id={data.id} aria-labelledby={headingId} className={twMerge("scroll-mt-28 md:scroll-mt-32", className)}>
      <h2
        id={headingId}
        className="font-instrument-sans text-2xl font-bold tracking-tight text-(--text-main-color) md:text-3xl">
        {data.label}
      </h2>

      <div className="space-y-3 pt-5 md:pt-6">
        {data.faqsItems.map((item, index) => {
          // Keyed by question, not position, so the open answer stays open while search/filters change the list
          const itemId = `${data.id}:${item.question}`;

          return (
            <FaqCommonCard
              key={itemId}
              question={item.question}
              answer={item.answer}
              index={index}
              isOpen={openItemId === itemId}
              onToggle={() => onToggle(itemId)}
            />
          );
        })}
      </div>

      <Link
        href={data.link.href}
        title={data.link.label}
        className="group mt-5 inline-flex items-center gap-2 font-inter text-sm font-semibold text-(--cta-button-background) underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background) md:text-base">
        {data.link.label}
        <LuArrowRight aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </section>
  );
}

export default FaqCategoryGroup;
