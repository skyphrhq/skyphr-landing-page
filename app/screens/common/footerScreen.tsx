"use client";

import SkyphrChristmasWhiteLogo from "@/app/assets/logo/skyphr-christmas-logo-transparent-white.webp";
import SkyphrWhiteLogo from "@/app/assets/logo/skyphr-logo-transparent-white.webp";
import ChristmasNote from "@/app/components/christmasNote";
import CookiePreferencesButton from "@/app/components/cookiePreferencesButton";
import { CHRISTMAS_THEME_DATA } from "@/app/content/pageContent/christmas.data";
import { EXTRA_PAGE_LINKS_DATA, NAVBAR_LINKS_DATA } from "@/app/content/pageContent/navbar.data";
import { SOCIAL_LINKS } from "@/app/content/pageContent/socilaLinks.data";
import { FindNavItem } from "@/app/utils/helpers/helper";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterSubGroup {
  categoryLabel?: string;
  links: FooterLinkItem[];
}

interface FooterGroup {
  title: string;
  titleHref?: string;
  subGroups: FooterSubGroup[];
}

// Links of one navbar dropdown category, e.g. ("hire", "backend-engineering") → the backend hire pages
const getCategoryLinks = (pageId: string, categoryId: string): FooterLinkItem[] =>
  NAVBAR_LINKS_DATA.filter((page) => page.id === pageId)
    .flatMap((page) => page.dropDown ?? [])
    .filter((category) => category.id === categoryId)
    .flatMap((category) => category.dropDown ?? []);

// Option 2: Parent service categories pointing to section anchors on the indexable /services hub
const SERVICE_ANCHOR_LINKS: FooterLinkItem[] = [
  { label: "AI/ML", href: "/services#ai-ml" },
  { label: "Software", href: "/services#software" },
  { label: "Application", href: "/services#application" },
  { label: "UI/UX Design", href: "/services#ui-ux-design" },
];

const PRODUCT_LINKS: FooterLinkItem[] = [
  { label: "Sky AI Voice Agent", href: "/ai-voice-agent" },
  { label: "SkyLens Website Audit", href: "https://lens.skyphr.com", external: true },
];

const EXCLUDED_COMPANY_HREFS = new Set(["/sitemap", "/privacy-policy"]);

const buildFooterLinkGroups = (): FooterGroup[] => {
  const aiMlHireLinks = getCategoryLinks("hire", "ai-ml-engineering");

  const backendAndAiSubGroups: FooterSubGroup[] = [
    { links: getCategoryLinks("hire", "backend-engineering") },
    ...(aiMlHireLinks.length > 0
      ? [
          {
            categoryLabel: "AI & ML",
            links: aiMlHireLinks,
          },
        ]
      : []),
  ];

  const topLevelPages = NAVBAR_LINKS_DATA.filter((page) => page.dropDown.length === 0);
  // The Company dropdown's own pages (About Us, Blog); its product category is the "Products" column
  const companyDropdownPages =
    FindNavItem(NAVBAR_LINKS_DATA, "company")?.dropDown.filter((page) => page.isLink && page.dropDown.length === 0) ??
    [];
  const companyLinks = [
    ...topLevelPages.filter((page) => page.type !== "listing"),
    ...companyDropdownPages,
    ...topLevelPages.filter((page) => page.type === "listing"),
    ...EXTRA_PAGE_LINKS_DATA,
  ].filter((page) => !EXCLUDED_COMPANY_HREFS.has(page.href));

  return [
    {
      title: "Company",
      subGroups: [{ links: companyLinks }],
    },
    {
      title: "Products",
      titleHref: "/sky-ai",
      subGroups: [{ links: PRODUCT_LINKS }],
    },
    {
      title: "Services",
      titleHref: "/services",
      subGroups: [{ links: SERVICE_ANCHOR_LINKS }],
    },
    {
      title: "Hire Frontend",
      titleHref: "/hire",
      subGroups: [{ links: getCategoryLinks("hire", "frontend-engineering") }],
    },
    {
      title: "Hire Backend & AI",
      titleHref: "/hire",
      subGroups: backendAndAiSubGroups,
    },
    {
      title: "Hire UI/UX",
      titleHref: "/hire",
      subGroups: [{ links: getCategoryLinks("hire", "ui-ux-design") }],
    },
  ];
};

const FOOTER_LINK_GROUPS: FooterGroup[] = buildFooterLinkGroups();

function FooterScreen() {
  const pathname = usePathname();
  const [openFooterGroup, setOpenFooterGroup] = useState<{ pathname: string; title: string } | null>(null);
  const activeFooterGroup = openFooterGroup?.pathname === pathname ? openFooterGroup.title : null;

  return (
    <div className="w-full bg-(--root-black-color) relative overflow-hidden font-inter">
      {/* Huge Background Text */}
      <div className="absolute hidden xl:flex xl:bottom-[-5%] left-0 right-0 justify-center w-full pointer-events-none select-none overflow-hidden">
        <span className="text-[clamp(120px,24vw,500px)] leading-none font-bold text-white/8 font-instrument-sans whitespace-nowrap text-center">
          Skyphr
        </span>
      </div>

      <div className="skyphr-container relative z-10">
        {/* Middle Content */}
        <div className="flex flex-col py-12 md:py-14 lg:py-16 gap-10 lg:gap-12">
          <div className="w-full">
            <div className="w-full flex flex-col md:items-center md:flex-row gap-10 md:gap-20 lg:gap-28">
              <div className="max-w-90">
                <div className="flex items-center gap-3 mb-6">
                  <Image
                    src={SkyphrWhiteLogo}
                    alt="Skyphr"
                    title="Skyphr"
                    width={220}
                    height={57}
                    className="skyphr-christmas-off w-55 h-14.25 object-contain -ml-2.5"
                  />
                  {/* Seasonal logo with a Santa hat, swapped in only during CHRISTMAS_SEASON */}
                  <Image
                    src={SkyphrChristmasWhiteLogo}
                    alt="Skyphr"
                    title="Skyphr"
                    width={216}
                    height={70}
                    sizes="216px"
                    className="skyphr-christmas w-54 h-17.5 object-contain"
                  />
                </div>
                <p className="text-neutral-300 text-sm leading-6">
                  Skyphr designs and builds scalable digital products with strategy, clean interfaces and reliable
                  engineering.
                </p>
                <address className="not-italic text-neutral-300 text-sm leading-6 mt-4 hidden">
                  A-568, Money Plant High St, Gota, Ahmedabad, Gujarat 382470, India
                  <span className="block text-neutral-500">GSTIN: 24HARPP4908J1Z2</span>
                </address>
              </div>
              <div className="flex items-center justify-start md:justify-end gap-3 grow">
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }, index) => (
                  <Link
                    key={index}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="group w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-(--root-white-color) hover:border-(--root-white-color) hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all duration-300">
                    <Icon className="text-xl transition-transform duration-300 group-hover:scale-110" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Accordion Links */}
          <div className="flex flex-col md:hidden border-t border-white/10">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title} className="border-b border-white/10">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-white"
                  aria-expanded={activeFooterGroup === group.title}
                  onClick={() =>
                    setOpenFooterGroup(activeFooterGroup === group.title ? null : { pathname, title: group.title })
                  }>
                  <span className="text-base font-medium">{group.title}</span>
                  <FaChevronDown
                    className={`text-xs shrink-0 transition-transform duration-300 ${activeFooterGroup === group.title ? "rotate-180" : ""}`}
                  />
                </button>
                {activeFooterGroup === group.title && (
                  <div className="flex flex-col gap-3.5 pb-5">
                    {group.subGroups.map((sub, subIdx) => (
                      <div key={sub.categoryLabel ?? subIdx} className="flex flex-col gap-2">
                        {sub.categoryLabel && sub.links.length > 0 && (
                          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            {sub.categoryLabel}
                          </span>
                        )}
                        {sub.links.map((link) => (
                          <Link
                            key={`${group.title}-${link.href}-${link.label}`}
                            href={link.href}
                            title={link.label}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                            className="text-(--footer-links-color) hover:text-(--text-white-color) transition-colors text-base font-medium">
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Columns */}
          <div className="hidden flex-1 grid-cols-2 md:grid md:grid-cols-3 xl:flex xl:items-start xl:justify-between gap-x-7 gap-y-10 pt-2">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col gap-3.5">
                {group.titleHref ? (
                  <Link
                    href={group.titleHref}
                    title={group.title}
                    className="text-white hover:text-neutral-200 transition-colors font-semibold text-base xl:text-lg">
                    {group.title}
                  </Link>
                ) : (
                  <span className="text-white font-semibold text-base xl:text-lg">{group.title}</span>
                )}

                {group.subGroups.map((sub, subIdx) => (
                  <div key={sub.categoryLabel ?? subIdx} className="flex flex-col gap-2">
                    {sub.categoryLabel && sub.links.length > 0 && (
                      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 pt-1">
                        {sub.categoryLabel}
                      </span>
                    )}
                    {sub.links.map((link) => (
                      <Link
                        key={`${group.title}-${link.href}-${link.label}`}
                        href={link.href}
                        title={link.label}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="text-(--footer-links-color) hover:text-(--text-white-color) transition-colors text-base font-medium">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-5 border-t border-white/10 gap-4">
          <p className="text-(--footer-links-color) text-sm">
            © {new Date().getFullYear()} Skyphr. All rights reserved.
          </p>
          <ChristmasNote text={CHRISTMAS_THEME_DATA.footerNote} className="text-(--text-white-color)" />
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/privacy-policy"
              title="Privacy Policy"
              className="text-(--footer-links-color) text-sm hover:text-(--root-white-color) transition-colors">
              Privacy Policy
            </Link>
            <span className="w-px h-5 bg-(--footer-links-color)"></span>
            <CookiePreferencesButton className="text-(--footer-links-color) text-sm hover:text-(--root-white-color) transition-colors" />
            <span className="w-px h-5 bg-(--footer-links-color)"></span>
            <Link
              href="/sitemap"
              title="Sitemap"
              className="text-(--footer-links-color) text-sm hover:text-(--root-white-color) transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FooterScreen;
