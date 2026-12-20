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

const title = "Hire Dedicated Developers & Designers | Skyphr";
const description =
  "Hire dedicated frontend, backend, AI/ML, and UI/UX specialists from Skyphr for SaaS platforms, AI products, and custom software delivery.";
const path = "/hire";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
});

const hireCategories = NAVBAR_LINKS_DATA.find((item) => item.id === "hire")?.dropDown ?? [];

function HireHubPage() {
  return (
    <main className="w-full bg-(--root-white-color)">
      <JsonLd
        data={[
          generateWebPageSchema({ title, description, path }),
          generateBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Hire", path },
          ]),
        ]}
      />
      <section className="w-full px-4 pt-30 pb-12 md:pt-42 md:pb-16 xl:pt-55 xl:pb-20">
        <div className="skyphr-container px-0!">
          <div className="max-w-4xl">
            <h1 className="pt-4 font-instrument-sans text-4xl font-bold tracking-tight text-(--text-main-color) md:text-5xl xl:text-6xl">
              Hire Dedicated{" "}
              <span className="font-playfair-display italic font-semibold text-(--cta-button-background)">
                Developers &amp; Designers
              </span>
            </h1>
            <p className="max-w-2xl pt-5 font-instrument-sans text-base font-medium leading-7 text-(--text-secondary-color) md:text-lg">
              Scale your engineering and product teams with vetted frontend, backend, AI/ML, and UI/UX specialists ready
              to integrate into your workflow.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full px-4 pb-20 md:pb-28">
        <div className="skyphr-container px-0!">
          <div className="flex flex-col gap-14 md:gap-16">
            {hireCategories.map((category) => {
              const links = category.dropDown.filter((link) => link.isLink);
              if (!links.length) return null;

              return (
                <section key={category.id}>
                  <h2 className="font-instrument-sans text-2xl font-bold text-(--text-main-color) md:text-3xl">
                    {category.label}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {links.map((link) => (
                      <Link
                        key={link.id}
                        href={link.href}
                        title={/^hire\b/i.test(link.label) ? link.label : `Hire ${link.label}`}
                        className={twMerge(
                          "group flex flex-col justify-between border border-(--border-color) bg-(--about-us-card-bg) p-6 transition-colors duration-200 hover:border-(--cta-button-background)",
                          COMMON_BORDER_RADIUS,
                        )}>
                        <h3 className="font-instrument-sans text-xl font-bold text-(--text-main-color) group-hover:text-(--cta-button-background)">
                          {/^hire\b/i.test(link.label) ? link.label : `Hire ${link.label}`}
                        </h3>
                        <span className="pt-4 font-inter text-sm font-semibold text-(--cta-button-background)">
                          View role &rarr;
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
          <div className="pt-12">
            <CTAButton btnStyle="CTA_PRIMARY" href="/services" className="w-full xs:w-fit">
              Explore End-to-End Services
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

export default HireHubPage;
