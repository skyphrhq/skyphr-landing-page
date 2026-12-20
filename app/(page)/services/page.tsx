import JsonLd from "@/app/components/JsonLd";
import CTAButton from "@/app/components/common/ctaButton";
import { NAVBAR_LINKS_DATA } from "@/app/content/pageContent/navbar.data";
import { COMMON_CONTACT_US_SECTION_DATA, HOME_PAGE_DATA } from "@/app/content/pageContent/pageData/home.data";
import ContactUsSection from "@/app/screens/contactUsSection";
import ReadyToScaleSection from "@/app/screens/readyToScaleSection";
import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { createPageMetadata } from "@/app/utils/seo/metadata";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/app/utils/seo/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

const title = "Digital Product Development Services | Skyphr";
const description =
  "Explore Skyphr services for AI development, SaaS platforms, custom software, enterprise applications, and UI/UX product design.";
const path = "/services";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
});

const serviceCategories = NAVBAR_LINKS_DATA.find((item) => item.id === "services")?.dropDown ?? [];

// Maps navbar category IDs/labels to the exact anchor IDs linked from FooterScreen
const getCategoryAnchorId = (id: string, label: string): string => {
  const normalized = `${id} ${label}`.toLowerCase();
  if (normalized.includes("ai")) return "ai-ml";
  if (normalized.includes("software")) return "software";
  if (normalized.includes("application") || normalized.includes("app")) return "application";
  if (normalized.includes("ui") || normalized.includes("ux") || normalized.includes("design")) return "ui-ux-design";
  return id;
};

function ServicesHubPage() {
  return (
    <main className="w-full bg-(--root-white-color)">
      <JsonLd
        data={[
          generateWebPageSchema({ title, description, path }),
          generateBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path },
          ]),
        ]}
      />
      <section className="w-full px-4 pt-30 pb-12 md:pt-42 md:pb-16 xl:pt-55 xl:pb-20">
        <div className="skyphr-container px-0!">
          <div className="max-w-4xl">
            <h1 className="pt-4 font-instrument-sans text-4xl font-bold tracking-tight text-(--text-main-color) md:text-5xl xl:text-6xl">
              Software, AI &amp; Product{" "}
              <span className="font-playfair-display italic font-semibold text-(--cta-button-background)">
                Services
              </span>
            </h1>
            <p className="max-w-2xl pt-5 font-instrument-sans text-base font-medium leading-7 text-(--text-secondary-color) md:text-lg">
              From AI agents and LLM integrations to scalable SaaS platforms and enterprise software, explore our
              end-to-end engineering and design capabilities.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full px-4 pb-20 md:pb-28">
        <div className="skyphr-container px-0!">
          <div className="flex flex-col gap-14 md:gap-16">
            {serviceCategories.map((category) => {
              const links = category.dropDown.filter((link) => link.isLink);
              if (!links.length) return null;

              const sectionId = getCategoryAnchorId(category.id, category.label);

              return (
                <section key={category.id} id={sectionId} className="scroll-mt-28 md:scroll-mt-32">
                  <h2 className="font-instrument-sans text-2xl font-bold text-(--text-main-color) md:text-3xl">
                    {category.label}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {links.map((link) => (
                      <Link
                        key={link.id}
                        href={link.href}
                        title={link.label}
                        className={twMerge(
                          "group flex flex-col justify-between border border-(--border-color) bg-(--about-us-card-bg) p-6 transition-colors duration-200 hover:border-(--cta-button-background)",
                          COMMON_BORDER_RADIUS,
                        )}>
                        <h3 className="font-instrument-sans text-xl font-bold text-(--text-main-color) group-hover:text-(--cta-button-background)">
                          {link.label}
                        </h3>
                        <span className="pt-4 font-inter text-sm font-semibold text-(--cta-button-background)">
                          Explore service &rarr;
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
          <div className="pt-12">
            <CTAButton btnStyle="CTA_PRIMARY" href="/hire" className="w-full xs:w-fit">
              Looking to Hire Dedicated Developers?
            </CTAButton>
          </div>
        </div>
      </section>

      {HOME_PAGE_DATA?.readyToScale && (
        <section className="w-full h-auto overflow-hidden">
          <ReadyToScaleSection data={HOME_PAGE_DATA.readyToScale} />
        </section>
      )}
      <section className="w-full h-auto overflow-hidden">
        <ContactUsSection data={COMMON_CONTACT_US_SECTION_DATA} />
      </section>
    </main>
  );
}

export default ServicesHubPage;
