# Skyphr Landing Page: Project Conventions

This file is the single source of truth for how code is written in this repo. Everything here is taken from the code as it is today (audited 27 Sep 2026). Where the code is inconsistent, the rule below is the **dominant** pattern, and section 9 lists the exceptions.

> **Content work** (copy, titles, FAQs, metadata in `app/content/`) follows [PAGE_CONTENT_RULES.md](PAGE_CONTENT_RULES.md). Read it before every content change.

> If a change needs to break a convention, ask first. If you add a convention (a new color variable, a new folder, a new file type), update this file in the same change.

---

## 1. Project Overview

Marketing site for **Skyphr** (AI, SaaS and custom software studio) at https://skyphr.com, including the SkyAI sub-brand page (`/sky-ai`).

| Area | What the project uses |
|---|---|
| Framework | Next.js **16.2.2**, App Router, React **19.2.4** |
| Language | TypeScript (`strict: true`) in `.ts` / `.tsx` only |
| Styling | **Tailwind CSS v4** (via `@tailwindcss/postcss`, no `tailwind.config`) + a single global stylesheet with `:root` CSS variables |
| Class merging | `tailwind-merge` (`twMerge`) |
| Animation | GSAP 3 + `@gsap/react` (`useGSAP`), ScrollTrigger / ScrollToPlugin registered in `app/lib/gsap.ts` |
| Smooth scroll | `lenis` (`app/components/smoothScrollProvider.tsx`) |
| Slider | `keen-slider` |
| Icons | `react-icons` (`fa`, `fa6`, `hi2`, `lu`, `pi`, `si`, ...) |
| Forms | `cleave.js` for phone formatting, Cloudflare Turnstile, IPInfo Lite (see `app/components/commonContatcUsForm.tsx`) |
| Package manager | **pnpm** (`pnpm-lock.yaml`) |
| Lint | ESLint 9 flat config: `eslint-config-next` core-web-vitals + typescript (`eslint.config.mjs`) |
| Formatter | No Prettier config in the repo. Match existing formatting: double quotes, semicolons, trailing commas, 2-space indent, long lines (~120 chars) |
| Commits | Husky `commit-msg` hook runs commitlint (`commitlint.config.cjs`): conventional commits, lower-case type/scope, header ≤ 72 chars, no trailing period. Allowed types: `build chore ci docs feat feature fix perf refactor revert style test` |
| Content | Hardcoded TypeScript data objects in `app/content/pageContent/` (no API; blog blocks are edited through the local blog CMS, see "Blog CMS" below) + Markdown mirrors of pages in `app/content/markdown/` for AI agents |

Scripts: `pnpm dev` (site on **http://localhost:3000** + blog CMS on **http://localhost:5175**), `pnpm dev:site` (site only), `pnpm dev:cms` (CMS only), `pnpm build`, `pnpm start`, `pnpm lint`.

### Blog CMS
- `pnpm dev` runs `blog-cms/dev.mjs`, which starts both servers and stops both when either exits (Ctrl+C included).
- `blog-cms/` holds the prebuilt blog CMS (`index.html` + `assets/`), its API (`services/`, a Vite plugin) and `server.mjs`, which serves the UI and runs the plugin's `/api/*` handler (port 5175, override with `CMS_PORT`). The CMS code itself is maintained in its own repo; only `server.mjs`, `dev.mjs` and `package.json` (`"type": "module"`) are ours. It is **local-only**: excluded from `tsconfig.json`, ESLint, Next output tracing (`outputFileTracingExcludes` in `next.config.ts`) and the Vercel upload (`.vercelignore`). Never import from `blog-cms/` in `app/`.
- The CMS loads every block in `blog.config.json` (and everything they import) outside Next, so `server.mjs` loads the root `.env` itself (`process.loadEnvFile`). If any block's import throws (e.g. `clientInquiry.ts` without its `NEXT_PUBLIC_*` vars), the whole API fails and the CMS shows "No blogs yet". Keep top-level code in blog blocks and their imports free of browser-only or Next-only APIs.
- The CMS API needs the devDependencies `vite`, `formidable`, `sharp` and `chokidar`. If it fails with "Cannot find native binding" (rolldown), run `pnpm install --force`.
- `skyphr-cms-config/blog.config.json` registers blog blocks. The CMS aliases `@` to `baseEntryPoint`, so it must be `.` (the repo root, same as `tsconfig` `@/*`) for the blocks' `@/app/...` imports to resolve; section `module` paths are therefore `./app/components/blog/<block>`. Saved posts are JSON in `data/blogs/<slug>.json`; uploaded images go to `public/blog/images/` (`hero/` for Blog Hero; the `assets` key is the lower-cased section name) so they're servable by URL. The saved image `url` is a file path (`./public/blog/images/...`): strip `./public` to get the site URL.
- CMS field types (`STRING`, `TEXTAREA`, `RICH_TEXT`, `NUMBER`, `BOOLEAN`, `IMAGE`, `ARRAY`) and `CMSImageData` (the saved IMAGE value: `url`, `alt?`, `width`, `height`) live in `types/type.ts`.

---

## 2. Folder Structure

```
LandingPage/
├── app/
│   ├── layout.tsx              # Root layout: fonts, JSON-LD, NavBar, Footer, providers, CookieConsentManager (loads GTM after consent)
│   ├── not-found.tsx           # 404 page
│   ├── sitemap.ts              # Built from NAVBAR_LINKS_DATA + /services + /hire hubs + EXTRA_PAGE_LINKS_DATA + blog posts (deduped)
│   ├── (page)/                 # Route group: every public page lives here
│   │   ├── page.tsx            # Home "/"
│   │   ├── about-us/page.tsx
│   │   ├── blog/page.tsx  +  blog/[slug]/page.tsx   # listing + one post
│   │   ├── portfolio/page.tsx  +  portfolio/[slug]/page.tsx   # listing + one case study
│   │   ├── contact/page.tsx
│   │   ├── hire/page.tsx  +  hire/[slug]/page.tsx
│   │   ├── services/page.tsx  +  services/[slug]/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── sitemap/page.tsx
│   │   └── sky-ai/page.tsx
│   ├── agent/[[...slug]]/route.ts  # Serves app/content/markdown/*.md as text/markdown
│   ├── screens/                # Page SECTIONS (full-width blocks composed by pages)
│   │   ├── common/             # Sections reused on 2+ pages (FAQ, footer, contact, process...)
│   │   ├── blogs/              # Blog article screen
│   │   └── *.tsx               # Page-specific sections (heroSectionEle, skyAiHeroSection...)
│   ├── components/             # Smaller building blocks: cards, pills, modals, providers
│   │   ├── common/             # Generic UI primitives (button, ctaButton, inputField, commonSectionHeader...)
│   │   ├── navbar/             # navBar, skyAiNavPill, dropdowns: navMegaPanel (grouped links: category tabs + pane on desktop, stacked on mobile) / navCompactPanel (flat list), picked from the data
│   │   ├── blog/               # CMS-style blog blocks (UIComponent + Schema pattern)
│   │   └── *.tsx               # Cards/pieces (testimonialCard, skyAiLensCard...)
│   ├── content/
│   │   ├── pageContent/        # All copy/data as typed TS objects
│   │   │   ├── *.data.tsx      # Shared data (faq, navbar, testimonial, common...)
│   │   │   └── pageData/       # One data file per page (+ hire/, service/, blog/ for slug pages)
│   │   └── markdown/           # Markdown version of each page (for /agent route + llms)
│   ├── assets/                 # Images imported into code (bundled by next/image)
│   │   ├── logo/               # Skyphr logos (.webp)
│   │   ├── svg/                # SVG icons (quote.svg)
│   │   └── webp/               # Photos/illustrations; subfolders per page (sky-ai/) or density (4x/)
│   ├── lib/gsap.ts             # GSAP + plugin registration. Always import gsap from here
│   ├── styles/
│   │   ├── globals.css         # Tailwind import, @theme breakpoints, :root tokens, navbar CSS
│   │   ├── animation.css       # Keyframes + animation helper classes
│   │   └── skyVoice.css        # /ai-voice-agent visuals: background (`.skyai-voice-bg`, blobs, grain), glass shell for every live UI card (`.skyai-voice-console`), call flow stages (`.skyai-voice-card`, `.skyai-voice-flow-stage-*`), greeting bubble (`.skyai-voice-bubble-sky`), transfer ringing pulse (`.skyai-voice-transfer-ping`), home "Our Products" Sky spotlight (`.skyai-voice-spotlight-*`)
│   └── utils/
│       ├── constants/          # *.constant(s).ts — shared class strings, animation presets, config
│       ├── helpers/helper.ts   # Pure helper functions
│       ├── helpers/clientInquiry.ts # Turnstile + client inquiry API submit, shared by every form
│       ├── helpers/cookieConsent.ts # Read/save the `skyphr_consent` cookie, clear tracking cookies, push Consent Mode to GTM
│       ├── helpers/blogContent.ts # Parsers for blog CMS TEXTAREA tables / FAQs (blocks + blog JSON-LD)
│       ├── helpers/sanitizeHtml.ts # `SanitizeRichText`: allowlist sanitizer for CMS RICH_TEXT HTML (no deps, runs in Next + the CMS)
│       ├── helpers/blogEmbed.ts # `BuildBlogEmbedDocument`: the sandboxed iframe document (CSP + height reporter) for blog Code Blocks
│       ├── interface/          # All TS interfaces/types (4 files, see below)
│       └── seo/                # metadata.ts (Next Metadata builders), schema.ts (JSON-LD builders)
├── types/type.ts               # SectionSchema + CMSImageData types for blog blocks
├── blog-cms/                   # Prebuilt local blog CMS + server.mjs (port 5175). Never deployed
├── skyphr-cms-config/          # blog.config.json: blog block registry for the CMS
├── public/                     # Static files served by URL
│   ├── favicon/  og-image/  .well-known/  skills/  videos/
│   ├── favicon.ico  robots.txt  llms.txt  site.webmanifest  auth.md
└── next.config.ts              # Redirects + headers for /.well-known files
```

### Where does X go?

| I'm adding... | Put it in | Example |
|---|---|---|
| A new page / route | `app/(page)/<kebab-route>/page.tsx` | `app/(page)/sky-ai/page.tsx` |
| A slug page family | `app/(page)/<route>/[slug]/page.tsx` + data map in `pageData/<route>/index.ts` | `services/[slug]` + `pageData/service/index.ts` |
| A full-width section used on one page | `app/screens/<camelName>Section.tsx` | `app/screens/skyAiHeroSection.tsx` |
| A section used on 2+ pages | `app/screens/common/` | `app/screens/common/frequentlyAskedQuestions.tsx` |
| A card, pill, badge, modal, small piece | `app/components/<camelName>.tsx` (its **own file**, never inline in the section) | `app/components/skyAiChallengeCard.tsx` |
| A shared CTA section (`ReadyToScaleSection`, `ContactUsSection`) on a page whose `<h1>` must stay the largest heading (blog posts) | pass `headingSize="COMPACT"`, which applies `COMPACT_SECTION_HEADING_CLASS` from `common.constant.ts`; other pages keep the default display size | `app/(page)/blog/[slug]/page.tsx` |
| A centered section heading (title rows + subline) | reuse `CommonSectionHeader`; pass `isSingleHeading` when the title has several lines so they stay one `<h2>` | `skyVoiceTrustSection.tsx` |
| A heading that renders `TextChunk[][]` title rows (any section or hero) | never lay title words out as flex items: a flex item is block-level, so `innerText` and text extractors read the heading one word per line. Section titles use `TITLE_TEXT_FLOW` (`common.constant.ts`): one `<h2>` (`HEADING`), rows as inline spans (`ROW`, which from `md` ends each row with a generated `\A` line break via `.skyphr-title-row` in `globals.css`), chunks `inline-block` (`CHUNK`) for the GSAP reveal, a `{" "}` after every chunk and row as the word space, alignment by `text-start` / `text-center` (not `justify-*` / `items-*`); used by `CommonSectionHeader`, `CaseStudySectionHeader` and `ReadyToScaleSection`. For other headings, below `md` the rows must flow as one sentence, not stack per row: apply `MOBILE_TITLE_FLOW` (`common.constant.ts`): `HEADING` on the `<h1>`/`<h2>`, `ROW` on each row + a `{" "}` after it, `ANIMATED_CHUNK` on chunks GSAP reveals with a y transform, `ITALIC_SPACE` (or `ITALIC_SPACE_PADDED` with `px-[0.2em] -mx-[0.2em]`) on italic chunks so the slanted glyph doesn't eat the word space. Hero titles whose last row is a separate subtitle/tagline (`servicesSectionHero`, `commonHirePageHeroSection`) and the giant `ourServiceSection` title keep their rows | `commonSectionHeader.tsx`, `readyToScaleSection.tsx` |
| A generic reusable UI primitive | `app/components/common/` | `app/components/common/ctaButton.tsx` |
| Page copy / data | `app/content/pageContent/pageData/<camelName>.data.ts` | `skyAi.data.ts` |
| Data shared across pages | `app/content/pageContent/<name>.data.tsx` | `faq.data.tsx` |
| Markdown mirror of a page | `app/content/markdown/<route>.md` | `markdown/services/ui-ux-design.md` |
| Props interface for a component | `app/utils/interface/common.interface.ts` | `SkyAiLensCardInterface` |
| Props interface for a section | `app/utils/interface/section.interface.ts` | `SkyAiChallengesSectionInterface` |
| Data shape for page content | `page.interface.ts` (shared page blocks) or `data.interface.ts` (navbar, hire, SkyAI) | `CommonPageDataInterface`, `SkyAiPageDataInterface` |
| Shared Tailwind class string / animation preset | `app/utils/constants/common.constant.ts` / `animation.constant.ts` | `COMMON_SECTION_PADDING` |
| Helper function | `app/utils/helpers/helper.ts` | `NormalizePath` |
| Form submission (Turnstile token + client inquiry API) | `app/utils/helpers/clientInquiry.ts`; each form passes its own `NEXT_PUBLIC_*_FORM_ID` | `GetTurnstileToken`, `SubmitClientInquiry` |
| SEO metadata / JSON-LD (entity names from a page title go through `getSchemaName`: the text before the first `|`; JSON-LD only states what the page shows: no `offers` without a public price, no features or languages the page doesn't list) | `app/utils/seo/metadata.ts` / `schema.ts` | `normalizePageMetadata`, `generateFaqSchema` |
| People & roles in JSON-LD / bylines | `founder.data.ts` is the single source: Varun Patel = the only `founder` ("Founder & CEO", `@id` `/about-us#varun-patel`); Bhavini Patel = `employee` / blog author only ("Business Development Executive", `@id` `/#bhavini-patel`), never founder or co-CEO. Organization `founder` / `employee` and blog `author` nodes are built from it; Blog Hero `authorRole` uses the same titles. Personal profile URLs (incl. Medium) go in `sameAs` only once verified | `schema.ts` (`FOUNDER_PERSON_NODE`) |
| Social / publication URLs | `socilaLinks.data.tsx`: `SOCIAL_LINKS` (footer icons), `SAME_AS_URLS` (Organization `sameAs`), `MEDIUM_PUBLICATION_URL` (Skyphr Insights on Medium: footer icon, /blog header `publicationLink`, article sidebar, `sameAs`) | `footerScreen.tsx` |
| FAQ answer text for JSON-LD / search | `GetNodeText` (`helper.ts`) joins JSX children with no separator, mirroring the rendered text (word spaces are the explicit `{" "}`), so `FAQPage` JSON-LD matches the visible answer word for word, links included | `generateFaqSchema` |
| Analytics / ads / any third-party tracker or lookup (DPDP Act 2023) | Inside the **GTM container**, fired by the `skyphr_consent_update` event / Consent Mode. Never a `<Script>` in `layout.tsx` or a page. GTM itself loads only from `app/components/cookieConsentManager.tsx` after consent; consent state, constants and helpers are in `app/utils/constants/cookieConsent.constant.ts` + `app/utils/helpers/cookieConsent.ts`; banner copy in `app/content/pageContent/cookieConsent.data.ts`. A browser-side call that sends visitor data to a third party (e.g. IPinfo) must check `HasCookieConsent("functional")` first. Adding a vendor or category: update the banner data, the cookie list in `privacyPolicy.data.ts` (section 5) + markdown, and bump `COOKIE_CONSENT_VERSION` | `cookieConsentManager.tsx`, `commonContatcUsForm.tsx` |
| Color / design token | `:root` in `app/styles/globals.css` | `--skyai-lavender-bg` |
| Keyframes / animation classes | `app/styles/animation.css` | `skyai-sparkle-spin` |
| Page-specific complex CSS (too big for utilities) | its own file in `app/styles/`, `@import`ed from `globals.css`, classes prefixed | `app/styles/skyVoice.css` (`.skyai-voice-*`) |
| Table or FAQ in a blog post (the CMS has no table / repeatable-list editor) | a `TEXTAREA` field parsed by `ParseBlogTable` / `ParseBlogFaqs` in `app/utils/helpers/blogContent.ts`; tables render through the shared `BlogComparisonTable` (`app/components/blogComparisonTable.tsx`) | `blog/comparisonTable.tsx`, `blog/textSection.tsx` (optional `table`), `blog/faqSection.tsx` |
| HTML from a CMS `RICH_TEXT` field | **always** pass it through `SanitizeRichText` (`app/utils/helpers/sanitizeHtml.ts`) before `dangerouslySetInnerHTML`, never the raw JSON value; render it in an element with `.skyphr-blog-rich-text` (`app/styles/blogRichText.css`), which restores spacing/lists/headings that Tailwind's preflight removes. `HasRichTextContent` tells an emptied field (`<p></p>`) apart | `blog/textSection.tsx`, `blog/codeBlock.tsx` |
| Live HTML in a blog post (calculator, widget, embed with its own `<style>` / `<script>`) | the `Code Block` block: the code is a `TEXTAREA` run inside `BlogCodeEmbedFrame` (`app/components/blogCodeEmbedFrame.tsx`), an iframe with `sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"` (never add `allow-same-origin`, `allow-top-navigation` or `allow-forms`) and the CSP from `BuildBlogEmbedDocument` (inline code only, no network). It sizes itself from the embed's `postMessage` height, trusted only from its own iframe. Never put CMS code in the page with `dangerouslySetInnerHTML` | `blog/codeBlock.tsx` |
| Decorative looping video outside page data (e.g. Sky's orb) | `public/videos/<kebab-name>.mp4` + `VideoOptionsInterface` constant in `common.constant.ts`, rendered by `HeroVideo` | `SKY_VOICE_ORB_VIDEO` → `/videos/sky-orb-video.mp4` |
| Indexable page that isn't in the header nav | `EXTRA_PAGE_LINKS_DATA` in `navbar.data.tsx` (feeds `app/sitemap.ts`, the `/sitemap` page and the footer "Company" column) | `/sky-ai` |
| Dropdown link description / mega panel promo card | `description` / `featured` on the item in `navbar.data.tsx` (`NavFeaturedCard`); external `href`s are skipped by `app/sitemap.ts` | `our-products`, `hire.featured` |
| Product cards in a navbar dropdown (Products) | a mega panel category with `panelLayout: "CARDS"` in `navbar.data.tsx`; each link sets `label`, `description`, `icon` (a react-icons component), `cardTheme` (picks the live mini preview: `NIGHT` = Sky call, `navbar/navSkyPreview.tsx`: still orb poster frame (never the 3.5 MB orb video in the navbar, and the orb never spins), call rings, "Live call" chip, booking toast; `INDIGO` = SkyLens audit, `navbar/navSkyLensPreview.tsx`: browser with a scan beam + score rings) and `href`/`target`, rendered by `navbar/navProductCard.tsx`: a light card (lavender surface, 1px grey `border` (not a `ring`: the card's `box-shadow` in `.skyphr-nav-product-card` would override a ring), periwinkle border on hover, brand border + outline on the current page, lavender shadow, 24px gap between cards so the two read as separate products) with the preview stage on top (Sky purple-lilac, SkyLens periwinkle) and icon (or the link's optional `logo`, e.g. `app/assets/webp/navbar/sky-voice-agent-logo.webp`) + name + arrow (right after the name, never in a circle button) + description below. Preview labels are `NAV_PRODUCT_PREVIEW_LABELS` (`common.constant.ts`), CSS is `.skyphr-nav-product-*` / `.skyphr-nav-sky-*` / `.skyphr-nav-lens-*` in `globals.css`. On fine pointers the card has a cursor glare and parallax: floating preview pieces set `data-depth` (px of travel) and the card moves them with `gsap.quickTo`; off for touch and reduced motion. Animations run only while the panel is open (→ for internal pages, ↗ only for `target: "_blank"`; the current page gets a "Current page" badge). A dropdown with one category and no loose links shows no tab rail. A flat list of pages (Company: About Us, Blog) opens the compact dropdown instead | `products`, `company` in `navbar.data.tsx` |
| FAQ accordion item (any page) | `FaqCommonCard` (`app/components/faqCommonCard.tsx`): the question is a `<button type="button" aria-expanded aria-controls>`, the answer a `role="region"` labelled by it and `inert` while collapsed (still in the HTML for crawlers and JSON-LD parity). Don't swap the button for a clickable `<div>` | `frequentlyAskedQuestions.tsx`, `faqCategoryGroup.tsx` |
| Link or button that opens in a new tab | add screen-reader text `NEW_TAB_SR_LABEL` (`common.constant.ts`) in an `sr-only` span; `CTAButton`, `NavMegaPanelLink` and `NavProductCard` do it for `target="_blank"`. Decorative icons/dots get `aria-hidden="true"` | `ctaButton.tsx` |
| Navbar CTAs | one primary action: Book a Call (`CTA_PRIMARY`); Contact Us is `CTA_SECONDARY` with `theme="LIGHT"` (outline), hidden from `xmd` to `xl` (1092–1279px) where the row is too tight for both; the logo is `shrink-0`. An open desktop panel dims the page with the backdrop in `navBar.tsx` | `navbar/navBar.tsx` |
| A page reached from a navbar button rather than the link row (Contact) | `type: "listing"` in `NAVBAR_LINKS_DATA`: skipped in the navbar, still in the footer "Company" column, `/sitemap` and `sitemap.xml` | `contact` |
| Looking up a nav item that may sit inside a dropdown (footer, `/sitemap`) | `FindNavItem(NAVBAR_LINKS_DATA, id)` from `helper.ts`, never a top-level-only `filter` | `footerScreen.tsx`, `sitemap/page.tsx` |
| Image used in a component | `app/assets/webp/` (subfolder per page if > 2 images) | `app/assets/webp/sky-ai/` |
| OG image | `public/og-image/<route-slug>.png` | `public/og-image/hire-nextjs-developers.png` |
| /ai-voice-agent page sections | `aiVoiceAgent.data.ts` (`AiVoiceAgentPageDataInterface`), in page order: `hero` (split layout, `highlights` proof points, `console` = the demo call the hero's `skyVoiceLiveCallCard` loops; `hero.console` and the title/description/CTAs also feed the home Sky spotlight, so keep their shape), `demoVideo` (untouched), `callFlow` (sticky stage from lg: `skyVoiceFlowStepItem` rows + `skyVoiceCallFlowStage`; below lg a `skyVoiceFlowProgressTab` step bar whose active segment fills until the auto-advance, the stage header hidden and the step copy under the stage; labels in `SKY_VOICE_CALL_FLOW_LABELS`), `transfer` (`skyVoiceTransferSection`: `skyVoiceFeaturePoint`s + `skyVoiceTransferDemo` / `skyVoiceTransferContactRow`; contacts in priority order with `attempt` SKIPPED / BUSY / NO_ANSWER / CONNECTED), `hours` (`skyVoiceHoursSection`: `skyVoiceHoursGrid` / `-Row` / `-Bar`; per day `team` + `contact` "HH:MM" ranges, the combined bar is their union from `MergeTimeRanges` in `helper.ts`, overnight windows are written already split across the two days, a day with no ranges shows as unavailable), `afterCall` (`record` → `skyVoiceCallRecord`, `outcomes` → `skyVoiceOutcomeChip`, then `cards` → `skyVoiceInfoCard`), `whoFor` (ARIA tabs: `skyVoiceIndustryTab` + `skyVoiceIndustryPanel`), `trust` (`skyVoiceGuardrailCard`). Copy only from confirmed product facts: no pricing, outbound calling, named CRMs, live spoken-language claims, admin/security internals or backend field names | `aiVoiceAgent.data.ts` |
| Scroll-expanding product video (/ai-voice-agent, right after the hero) | `demoVideo` in `aiVoiceAgent.data.ts` (`video` optional: without it the card shows only its gradient), rendered by `app/screens/skyVoiceDemoVideoSection.tsx` + `app/components/skyVoiceDemoVideo.tsx` (muted loop, plays only on screen, pause button). From `xlg` (1200px) it loads as a mini player (`SKY_VOICE_DEMO_VIDEO_MINI`: 300px wide, 50px from the screen's right and bottom) and grows on scroll into its 16:9 slot (container width, capped at `100svh - 15rem` tall so the arrived video fits under the navbar), arriving when the slot is centred on screen. While growing it is `position: fixed` with a transform that depends only on scroll progress (never read `scrollY` per frame to place it: that lags Lenis by a frame and shakes), driven by Lenis's scroll event (`useLenis`); at progress 1 it drops back into the slot (`gsap.matchMedia`, skipped for reduced motion). Keep `overflow-hidden` off the section and its wrappers, or the floating player is clipped. Below 1200px it's a plain 16:9 card with no title or text | `/videos/sky-demo-video.mp4` |
| Sky voice agent card on the home page ("Our Products", above the FAQ) | `ourProducts.skySpotlight` in `home.data.ts`, built from `AI_VOICE_AGENT_PAGE_DATA` (title, description, CTAs, the booking half of the English demo script, booked ticket), so edit the copy on the `/ai-voice-agent` data, not here. Rendered by `app/screens/ourProductsSection.tsx` → `app/components/skyVoiceSpotlightCard.tsx` (+ `skyVoiceSpotlightOrb`, `skyVoiceSpotlightBubble`, `skyVoiceSpotlightTyping`, `skyVoiceSpotlightBookedTicket`). One GSAP master timeline replays the call (typing dots before each Sky line, then the ticket), paused off screen and in background tabs; reduced motion shows the call still. | `ourProductsSection.tsx` |
| Hero video on a service page | `public/videos/<kebab-name>.mp4` + `heroVideo` in the page's `header` (shown instead of `heroImage`), rendered by `app/components/common/heroVideo.tsx` | `/videos/rag-development-services-hero.mp4` |
| Portfolio listing (`/portfolio`) | `pageData/portfolio.data.ts` (`PORTFOLIO_PAGE_DATA`, `PortfolioPageDataInterface`) + `markdown/portfolio.md`. Sections: `portfolioHeroSection` (`<h1>`, CTAs, then the core tech logo slider → `portfolioTechSlider` + `portfolioTechSliderGroup`, reusing the `.marquee-custom-slider` marquee; list only core development tech there, no CMS / design / integration tools), `portfolioListingSection` (`CommonSectionHeader`, category filter pills → `portfolioFilterButton`, 2-column grid of `portfolioProjectCard`s, each a link to `/portfolio/<slug>`), `ReadyToScaleSection` and `ContactUsSection`. A project's card lives in `listing.projects` (its `slug` must be a key in `pageData/portfolio/index.ts`; `filterIds` are the filter ids it shows under). Filters with no project are hidden; the grid is revealed as one block because cards mount/unmount with the filter | `portfolio.data.ts` |
| FAQ hub (`/faq`) | `pageData/faqPage.data.ts` (`FAQ_PAGE_DATA`, `FaqPageDataInterface`) + `markdown/faq.md`. Questions are **never written here**: each category's `faqsItems` picks existing entries from `faq.data.tsx` (or another page's data) by exact question text with `PickFaqItems` (`helper.ts`), which fails the build if a question is renamed or removed, so edit the copy at its source. Sections: `faqHeroSection` (plain `<h1>` + description, no CTAs or animation), `faqListingSection` (search input, category pills reusing `portfolioFilterButton`, one `faqCategoryGroup` per category: `<h2>`, `FaqCommonCard`s and its details link), then `ReadyToScaleSection`. The `FAQPage` JSON-LD is built from every category's `faqsItems`, the same list the page renders before filtering. Linked from the navbar Company dropdown (feeds the footer, `/sitemap` and `sitemap.xml`) | `faqPage.data.ts` |
| Case study (`/portfolio/<slug>`) | `pageData/portfolio/<slug>.data.ts` (`CaseStudyPageDataInterface`) + one line in `pageData/portfolio/index.ts` (feeds `generateStaticParams` and `sitemap.xml`) + `markdown/portfolio/<slug>.md`. Sections: `caseStudyHeroSection` (title rows, `variant: "brand"` for the blue word, optional `projectInfo` card on the right — `caseStudyProjectInfoCard`, grey solid card bottom-aligned with the title; never a project status item ("Status: In Development") in it or anywhere in portfolio copy, markdown or `llms.txt`, optional `heroImage`), `caseStudyCardGridSection` (The Brief / challenges / Inside the Product; the page picks `columns` 3/4, `tone` WHITE/GREY and `cardStyle`), for app case studies `screens` replaces `product` (`caseStudyScreenShowcaseSection` + `caseStudyScreenShowcaseCard` + `caseStudyScreenPreview`: from `lg` the screens' copy scrolls in the left column while the phone stays `sticky` on the right and crossfades (opacity only, no translate/scale, or it bounces) to the screen whose copy crosses the viewport's middle (ScrollTrigger `onToggle` → `activeIndex` state; other copy dims), with a `03 — 11` counter; below `lg` each copy block carries its own phone. Keep `overflow-hidden` off the section and its wrappers or the sticky breaks. `image` is optional and an empty phone frame of the same 9:19 shape stands in until the real screenshot is added to `app/assets/webp/portfolio/<project>/`), `caseStudyArchitectureSection` (numbered flow rail — `caseStudyFlowStepCard`, `isHighlighted` = blue card — with the "Built with" chips beside it from `xl`), `caseStudyResultsSection` (optional dark `keyResult`, then `caseStudyOutcomeCard`s), then the optional `security` / `engineering` (plain cards, right after `security`) / `outcomes` (Architecture Decisions & Delivery Outcomes: grey plain cards after `engineering`; only decisions and trade-offs the build actually has, never unverified metrics or compliance claims such as HIPAA/BAA, audit logs or offline queues that aren't built) / `useCases` (Use Cases & Industry Deployments: white `columns={2}` grid with no bottom padding, placed right before `impact` so it flows into impact's white band; target deployment workflows per industry, never named clients or client logos, each card 2–3 lines so it doesn't dilute the architecture story; deeper buyer copy belongs on a dedicated vertical page) / `technologies` blocks (`caseStudyCardGridSection` with `cardStyle` `ICON_DARK` / `ICON_LIGHT` → `caseStudyIconCard`; each card's `icon` is `createElement(Lu…)` in the data file, since icon components can't cross into client sections), `approach` (`caseStudyTimelineSection` + `caseStudyTimelineStepCard`: left rail on mobile, centre line with alternating cards from `lg`, brand line scrubs in on scroll) and `impact` (`caseStudyImpactSection` + `caseStudyImpactCard`: bento, the first card is the 2x2 brand-blue one), then the shared FAQ (`<SLUG>_FAQ_DATA` in `faq.data.tsx`), `ReadyToScaleSection` and `ContactUsSection`. Hero images go in `app/assets/webp/portfolio/` JSON-LD: `WebPage` + `CreativeWork` (`generateCaseStudySchema`) + `FAQPage` + `BreadcrumbList`; the case study's name in the breadcrumb and `CreativeWork` is its `/portfolio` card `title` in `listing.projects`, so the card title is the one name to change. Renaming a case study slug: rename the data file, markdown mirror, hero `.webp` and OG `.png` to the new slug, and add permanent redirects for both `/portfolio/<old>` and `/agent/portfolio/<old>` in `next.config.ts` `redirects()`, so indexed URLs keep working. Card body text in case study cards (info, icon, outcome, impact, timeline, flow step) is `text-sm leading-6 md:text-base md:leading-7`: never a fixed 14px on desktop, which is too small to read. The markdown mirror follows the data file section by section in page order (hero, `projectInfo`, brief … impact, FAQ with its header description, readyToScale CTAs) | `online-yoga-course-platform.data.ts` |
| Env variable | `.env` (git-ignored) + document it in `.env.example`; must be `NEXT_PUBLIC_*` if used client-side | `NEXT_PUBLIC_BASE_URL` |

There is **no** `hooks/`, `services/` or `api/` folder. No custom hooks exist today; API calls (`fetch`) live inside the component that uses them (`commonContatcUsForm.tsx`, `webMcpProvider.tsx`). If you need a reusable hook or service, ask first and add the folder here.

---

## 3. Styling & Design Tokens

### 3.1 Where styles live

- `app/styles/globals.css` is imported once in `app/layout.tsx`. It does `@import "tailwindcss"` and `@import "./animation.css"`, declares `@theme` breakpoints, declares all `:root` tokens, and holds the navbar / SkyAI-pill CSS that is too complex for utilities.
- Everything else is **Tailwind utility classes inline in JSX**. There are no CSS Modules, no SCSS, no styled-components.
- There is **no dark mode** (no `dark:` variants, no `prefers-color-scheme`). Dark sections (footer, `CTA_SECONDARY` with `theme="DARK"`) are just explicit dark backgrounds.

### 3.2 Color tokens (`:root` in `app/styles/globals.css`)

| Variable | Value | Usage (uses in TSX) |
|---|---|---|
| `--text-main-color` | `#0f0f0f` | Primary text, headings (≈100) |
| `--text-secondary-color` | `#5f5f5f` | Body / secondary text, dividers (≈60) |
| `--text-white-color` | `#f2f2f2` | Off-white text on dark or brand backgrounds (≈15) |
| `--root-white-color` | `#ffffff` | White backgrounds, white text (≈80) |
| `--root-black-color` | `#000000` | Black backgrounds, black text, black rings on secondary CTA (≈45) |
| `--cta-button-background` | `#3846da` | **Brand primary blue**: CTA backgrounds, brand text highlights, focus outlines (≈55) |
| `--bg-blue-shade` | `#6974e2` | Lighter brand blue: gradients, hero glow, accent text |
| `--active-link-bg` | `#3846da` | Active nav dropdown item background (same value as CTA) |
| `--active-hover-link-bg` | `#e3e3e3` | Grey pill on top-level nav hover/active |
| `--border-color` | `#dddddd` | Default borders (≈40) |
| `--about-us-card-bg` | `#f5f5f5` | Light grey card/surface background (≈15) |
| `--flow-step-active-bg` | `#ff5c35` | Case study flow: coral fill of a passed step's number circle, rail progress and its leading dot (complement of the brand blue, pops on white and on blue) |
| `--placeholder-color` | `#9ca3af` | Input placeholders |
| `--footer-links-color` | `#a3a3a3` | Footer link text (≈8:1 on black) |
| `--skyai-lavender-bg` | `#f6f7fe` | SkyAI page section/surface background |
| `--skyai-lavender-soft` | `#eef0fd` | SkyAI soft chips, pill gradient |
| `--skyai-lavender-border` | `#e5e8fb` | SkyAI borders, pill gradient |
| `--skyai-night-start` | `#15143a` | SkyAI dark gradient start |
| `--skyai-night-end` | `#3a3f9c` | SkyAI dark gradient end |
| `--skyai-periwinkle-light` | `#c9ccff` | SkyAI light accent border/text on dark |
| `--skyai-navy` | `#1a1e63` | Sky voice agent: deep navy (headline gradient start, Sky avatar, shadows) |
| `--skyai-voice-muted` | `#5e6178` | Sky voice agent: secondary text (bluish grey) |
| `--skyai-voice-body` | `#2a2c3f` | Sky voice agent: transcript body text |
| `--skyai-voice-subtle` | `#8c8fa6` | Sky voice agent: timestamps, caller waveform, footnote |
| `--skyai-voice-idle` | `#c4c6d6` | Sky voice agent: idle status/transcript dots |
| `--skyai-voice-indigo` | `#5560f0` | Sky voice agent: glow behind the orb |
| `--skyai-voice-periwinkle` | `#7f89ff` | Sky voice agent: headline gradient end, Sky avatar highlight |
| `--skyai-voice-haze` | `#b9beff` | Sky voice agent: background glow |
| `--skyai-voice-lilac` | `#e3d9ff` | Sky voice agent: corner glow, placeholder rim |
| `--skyai-voice-bg-mid` / `--skyai-voice-bg-end` | `#f7f6ff` / `#efeeff` | Sky voice agent: hero background gradient |
| `--skyai-voice-avatar-grey` | `#e7e8f3` | Sky voice agent: caller avatar gradient |
| `--skyai-voice-green` / `-green-bright` / `-green-light` | `#16a34a` / `#22c55e` / `#4ade80` | Sky voice agent: live dot, start-call button, booked icon |
| `--skyai-voice-red` / `-red-light` | `#ef4444` / `#f87171` | Sky voice agent: end-call button, "who it's for" important note |
| `--skyai-voice-success-bg` / `-bg-end` / `-border` / `-text` | `#f0fbf4` / `#e6f7ec` / `#cbebd6` / `#3f5b48` | Sky voice agent: "Consultation booked" card |
| `--christmas-red` / `--christmas-snow-color` | `#c8102e` / `#aab1ee` | Seasonal Christmas theme only: 404 greeting text, the red SkyAI pill and Santa's sleigh (shades via `color-mix` with white/black), hero snowflakes (see "Seasonal theme" in 3.3) |

Naming rule for new tokens: kebab-case, **role-based** (`--text-*-color`, `--*-bg`, `--*-border`), and prefix page-specific tokens with the page/brand (`--skyai-*`).

### 3.3 Other tokens

| Kind | Where | Values |
|---|---|---|
| Breakpoints | `@theme` in `globals.css` + Tailwind defaults | `xs` = 491px (custom), `sm` 640, `md` 768, `xmd` = 991px (custom), `lg` 1024, `xlg` = 1200px (custom, where `.skyphr-container` takes its desktop width; JS twin `SKY_VOICE_DEMO_VIDEO_EXPAND_MIN_WIDTH`), `xl` 1280, `2xl` 1536. Raw CSS uses `max-width: 991px` / `1199px` / `min-width: 1200px` |
| Fonts | CSS vars set by `next/font` in `layout.tsx` | `--font-instrument-sans`, `--font-inter`, `--font-playfair-display` |
| Container | `.skyphr-container` in `globals.css` | 100% width, 16px side padding below 1200px, `min(100% - 150px, 1540px)` from 1200px |
| Section padding | `COMMON_SECTION_PADDING` in `common.constant.ts` | `"py-15! md:py-20! xl:py-37.5!"` |
| Card radius | `COMMON_BORDER_RADIUS` in `common.constant.ts` | `"rounded-lg md:rounded-xl lg:rounded-2xl"` |
| Buttons | `GET_BUTTON_STYLE(btnStyle, theme)` in `common.constant.ts`, used by `CTAButton` | `CTA_PRIMARY`, `CTA_SECONDARY` × `LIGHT` / `DARK` |
| SkyAI card base | `SKYAI_SERVICE_CARD_BASE` in `common.constant.ts` | Shared class string for SkyAI service cards |
| Scroll reveal | `COMMON_SCROLL_TRIGGER_ANIMATION` / `COMMON_REVEL_ANIMATION` in `animation.constant.ts` | y 50 → 0, blur 10px → 0, 1s `power3.out`, stagger 0.1 |
| Above-the-fold hero reveal | `HERO_REVEAL_ANIMATION` in `animation.constant.ts` + start-state classes `.skyphr-hero-rise` / `.skyphr-hero-fade` in `app/styles/animation.css` | GSAP `to()` only (no `from`/`fromTo`, so there's no flash on hydration), opacity + y only, no blur. The LCP element (the hero `<h1>` rows) gets `.skyphr-hero-rise`, which never hides it; everything else gets `.skyphr-hero-fade` |
| Seasonal theme (Christmas) | `CHRISTMAS_SEASON` / `CHRISTMAS_PRE_PAINT_SCRIPT` / `CHRISTMAS_SNOWFLAKES` in `common.constant.ts`, styles in `app/styles/christmas.css`, copy in `app/content/pageContent/christmas.data.ts` | Festive pieces are server-rendered with `.skyphr-christmas` and stay `display: none` unless the `<head>` script sets `data-skyphr-christmas` on `<html>` (1 Dec to 1 Jan), so they switch off by themselves with no client JS and no layout shift. The navbar and footer swap to the Santa-hat logos (`app/assets/logo/skyphr-christmas-logo-transparent-black|white.webp`): the plain logo gets `.skyphr-christmas-off`, the seasonal one `.skyphr-christmas`. The SkyAI navbar pill uses one colour (red) in two faces, snow-white (default) and red: each hover (mouse only) flips it to the other face and it stays, with Santa's sleigh (`christmasSleigh.tsx`) pulling the new face in on a rope (WAAPI, `CHRISTMAS_PILL_FLIP`, one flip per hover). Reduced motion gets a cross-fade. Snow is CSS-only (transform, linear), 10 flakes on phones, none with reduced motion |
| Easing | `--ease-in-out` in `:root` | `cubic-bezier(0.77, 0, 0.175, 1)`: strong ease-in-out for on-screen movement (the Christmas SkyAI pill ride) |
| Spacing / shadow / radius / transition vars | none | There are **no** spacing, shadow or radius CSS variables (only the easing above). Use Tailwind's scale; transitions are `duration-200` / `duration-300` in utilities and `0.2s ease` in CSS |

### 3.4 How to consume tokens

Use the **Tailwind v4 CSS-variable shorthand** `utility-(--token)`. This is used ~500 times; `var()` in TSX is used only ~5 times.

```tsx
<p className="text-(--text-secondary-color)">...</p>
<div className="bg-(--about-us-card-bg) border border-(--border-color)">...</div>
<span className="bg-(--primary-color)/10" />   // opacity modifier works too (but see 9: --primary-color is undefined)
<div className="bg-linear-to-br from-(--skyai-night-start) to-(--skyai-night-end)" />
```

- In `globals.css`, use `var(--token)`.
- Inside `style={{}}` / SVG attributes, use `"var(--token)"` (e.g. `stroke="var(--cta-button-background)"`).
- Do **not** write `text-[var(--x)]` (old v3 form) or `bg-[#hex]`.
- Fonts: use the global classes `font-instrument-sans` (default UI/headings, ~145 uses), `font-inter` (small labels/meta, ~47), `font-playfair-display` (italic serif accents, ~23). They're defined in `globals.css`, not as Tailwind theme fonts.
- Gradients: use Tailwind v4 `bg-linear-to-*` (6 uses), not v3 `bg-gradient-to-*` (2 uses).
- Merge classes with `twMerge(...)`, never string concatenation, when a component accepts `className` / `classNames`.
- Important modifier is the v4 **suffix** form: `py-0!`, `px-0!` (used to override section padding from the page).

### 3.5 Responsive

Mobile-first Tailwind prefixes. Frequency: `md:` 320, `lg:` 169, `xl:` 128, `sm:` 72, `xs:` 15, `2xl:` 13, `xmd:` 2. The mobile navbar switches at **991px** (`globals.css`). Wrap content in `.skyphr-container` for horizontal gutters.

### 3.6 Hardcoded colors that bypass tokens (do not copy these)

| File | What |
|---|---|
| `app/components/blog/blogHero.tsx` | `bg-[#5b45f4]`, `text-white` |
| `app/components/processStepCard.tsx` | `bg-[#8b95f6]` (x2) |
| `app/components/navbar/skyAiNavPill.tsx` | SVG `stopColor="#3846da"` / `"#6974e2"` (= CTA / blue-shade tokens) |
| `app/components/heroBgAbstract.tsx` | `#6974e2`, `rgba(105,116,226,…)` (= `--bg-blue-shade`) |
| `app/screens/contactUsSection.tsx` | `from-[#3846da] via-[#4f5de8] to-[#6d7bfa]` (+ v3 `bg-gradient-to-br`) |
| `app/screens/skyAiHeroSection.tsx` | `from-[#9aa1f5] … to-[#6d3fe0]`, rgba glows |
| `app/screens/common/ourServiceSection.tsx` | `to-[#a7a7a7]` |
| `app/screens/common/ourApproachSec.tsx` | conic gradient `#d8b4fe,#fef08a,#fbcfe8,#c4b5fd`, `bg-white`, rgba shadows |
| `app/screens/common/footerScreen.tsx` | `text-neutral-300/500`, `border-white/20`, `bg-white/5` |
| `app/components/common/inputField.tsx`, `commonContatcUsForm.tsx` | `text-gray-*`, `border-gray-*`, `text-red-500` |
| `app/content/pageContent/service-steps.data.tsx` | ~96 Tailwind palette classes (`bg-purple-50`, `text-indigo-800`, …) |
| `app/content/pageContent/our-values.data.tsx` | 64 hex/rgba values (per-card colors) |
| `app/content/pageContent/common.data.tsx` | Card gradients `#0f0c29…`, `baseColor`/`darkColor` hex pairs |
| `app/content/pageContent/pageData/skyAi.data.ts` | `from-[#B8A7FF] via-[#8B7CFF] to-[#6D8BFF]` |
| `app/components/skyAiLensCard.tsx` | `bg-red-500` / `bg-amber-500` severity dots |
| `app/styles/globals.css` | `rgba(56,70,218,…)` (= CTA blue), `#555a78`, `rgba(0,0,0,0.5)` overlay |
| `app/styles/animation.css` | `rgba(15,15,15,0.08)` shadow |

Per-item decorative colors stored in **data files** (card accent colors) are an accepted pattern; hex in **component/screen JSX** is not.

---

## 4. Assets & Images

| Type | Location | How it's referenced |
|---|---|---|
| Content images (photos, illustrations, mockups) | `app/assets/webp/` | `import X from "@/app/assets/webp/x.webp"` → `next/image` `src={X}` |
| Page-specific image sets | `app/assets/webp/<page>/` (e.g. `sky-ai/`) | same, file prefixed with page: `skyai-rising-ai-api-costs.webp` |
| High-res (hero) variants | `app/assets/webp/4x/<name>-4x.webp` | imported in `pageData/service/*.ts` |
| Logos | `app/assets/logo/skyphr-*.webp` | static import |
| SVG icons | `app/assets/svg/` | static import used as `next/image` `src` (`quote.svg`) |
| UI icons | `react-icons` | `import { HiSparkles } from "react-icons/hi2"`; in data files wrap with `createElement(Icon)` |
| Custom inline SVG icons | a component in `app/components/common/` | `sparkleIcon.tsx` |
| OG images | `public/og-image/<route-slug>.png` (1 per page) | string path in page data `metadata.openGraph.images` |
| Hero videos | `public/videos/<kebab-name>.mp4` (H.264, muted loop, keep it small) | string URL in page data `header.heroVideo.src`; poster is a `.webp` import from `app/assets` |
| Favicons, manifest | `public/favicon.ico` (served at `/favicon.ico`), PNG icons in `public/favicon/`, `public/site.webmanifest` | string paths in `app/layout.tsx` `metadata.icons`. Never add `app/favicon.ico` / `app/icon.*`: Next's file convention emits a second, hash-query-stringed icon URL (`/favicon.ico?favicon.<hash>.ico`) that Google crawls as a separate asset |
| Agent/SEO files | `public/.well-known/`, `public/llms.txt`, `public/robots.txt` | served statically; headers set in `next.config.ts` |

Rules:
- **Format:** `.webp` for all raster images in `app/assets` (the only exception is `Frame 73.png`, see 9). `.png` only for OG images/favicons in `public/`.
- **File names:** kebab-case, descriptive, brand/page-prefixed where relevant: `skyphr-hero-background.webp`, `ai-development-automation.webp`, `skyai-messy-data-not-ready.webp`. No spaces, no `Frame 73`, no `dummy-*` in shipped UI.
- **Import names:** PascalCase describing the image: `import NotFoundImage from "@/app/assets/webp/skyphr-404.webp"`. (Service data files use SCREAMING_CASE `…_4X_IMG`; prefer PascalCase for new code.)
- **Timed / looping section animations:** continuous progress indicators are driven by one GSAP timeline or a scrubbed ScrollTrigger (no manual rAF loop, no React state per frame); the /ai-voice-agent call flow picks its step from ScrollTriggers on each step row and scrubs its rail (`skyVoiceCallFlowSection.tsx`). Scripted step-by-step demos that mount new UI per step (hero live call, transfer demo) run one cancellable `setTimeout` chain inside an effect, with React state per step (never per frame): it runs only while an `IntersectionObserver` says the card is on screen (and the tab is visible), restarts cleanly when cancelled, and with reduced motion renders the finished state, read with `useSyncExternalStore(SubscribeReducedMotion, PrefersReducedMotion, () => false)` from `helper.ts` (no setState inside the effect). See `skyVoiceLiveCallCard.tsx`, `skyVoiceTransferDemo.tsx`.
- **Sky's orb (`/ai-voice-agent`):** a muted looping video (`SKY_VOICE_ORB_VIDEO`) played by `HeroVideo` inside `skyVoiceOrb.tsx`, with the edges faded by a radial `mask-image` (`.skyai-voice-orb-video`) so its square background never shows. With reduced motion it renders the poster frame instead.
- **Rendering:** always `next/image` (`Image`) with `alt` and `title`; pass `width`/`height` from data (`ImageOptionsInterface` in `page.interface.ts`: `imagePath`, `alt`, `width`, `height`, `loading`, `className`). Default `loading="lazy"`; hero images set it explicitly in data. No raw `<img>` tags exist.
- Images are referenced from **data files**, not hardcoded in the component.
- **Videos:** never a raw `<video>` in a section; use `HeroVideo` (`app/components/common/heroVideo.tsx`) with `VideoOptionsInterface` data (`src`, `alt`, `width`, `height`, optional `poster`, `type`, `preload`, `className`). It sets `muted`/`playsinline` on the element and calls `play()` in an effect, because Safari ignores React's `muted` prop and blocks autoplay otherwise.
- **Alt / title text:** describe what the image shows and match the page or card it sits on (never copy another page's alt). Purely decorative images (background textures) use `alt=""` + `aria-hidden="true"`. Blog CMS images (`listing.image`, hero `image`, `seo.*.image`) always get a filled `alt`.
- **OG / Twitter images:** OG PNGs are 1200×630. Page metadata goes through `createPageMetadata` / `normalizePageMetadata`, which emit each image via `createOgImage` (`url`, `width`, `height`, `alt` = page title, `type`). Never pass a bare URL string to `openGraph.images` outside those helpers.

---

## 5. Naming Conventions

| Thing | Convention | Real examples |
|---|---|---|
| Route folders | kebab-case | `about-us/`, `privacy-policy/`, `sky-ai/` |
| Route files | Next defaults | `page.tsx`, `route.ts`, `layout.tsx`, `not-found.tsx`, `sitemap.ts` |
| Component / screen **file** | **camelCase** `.tsx`, one component per file, no folder-per-component, no `index.tsx` | `skyAiLensCard.tsx`, `commonSectionHeader.tsx`, `ourValuesSection.tsx` |
| Section (screen) file suffix | `…Section.tsx` | `skyAiChallengesSection.tsx`, `whyChooseSection.tsx` |
| Card file suffix | `…Card.tsx` | `testimonialCard.tsx`, `skyAiServiceCtaCard.tsx` |
| Page-specific prefix | page/brand prefix on file + component | `skyAi*` for SkyAI (`skyAiHeroSection`, `skyAiStatusPill`); `common*` for shared (`commonSectionHeader`) |
| Component function | PascalCase, matches file name | `skyAiLensCard.tsx` → `SkyAiLensCard`; `ctaButton.tsx` → `CTAButton` |
| Page component function | PascalCase + `Page` (home is `Home`) | `SkyAiPage`, `ServicesPage` |
| Props interface | `<ComponentName>Interface` | `SkyAiLensCardInterface`, `SkyAiChallengesSectionInterface`, `CommonButtonInterface` |
| Data-shape interface | PascalCase noun, often no suffix | `HeroSection`, `SkyAiServiceCard`, `CTA`, `SkyAiPageDataInterface` |
| Main content prop | `data` (sometimes `card` for list items) | `<SkyAiHeroSection data={SKY_AI_PAGE_DATA.hero} />` |
| Class override prop | **sections:** `classNames?: string`; **components:** `className?: string` | `FrequentlyAskedQuestions classNames="py-0!"`, `CTAButton className="w-full"` |
| Enum-like string props | SCREAMING_SNAKE string unions | `btnStyle="CTA_PRIMARY"`, `theme="DARK"`, `ANIMATION_DIRECTION` = `"TOP_LEFT"…` |
| Page data file | `<camelCase>.data.ts` (use `.tsx` only if it contains JSX) | `skyAi.data.ts`, `aboutUs.data.ts`, `faq.data.tsx` |
| Slug data files | `pageData/<group>/<kebab-slug>.data.ts` + `index.ts` map | `pageData/hire/nextjs-developer.data.ts`, `pageData/hire/index.ts` |
| Page data export | `SCREAMING_SNAKE` + `_PAGE_DATA` | `SKY_AI_PAGE_DATA`, `HOME_PAGE_DATA`, `SERVICE_PAGE_DATA_BY_SLUG` |
| Shared data export | `SCREAMING_SNAKE` + `_DATA` | `FAQ_DATA`, `NAVBAR_LINKS_DATA` |
| Constants file | `<name>.constant.ts` | `common.constant.ts`, `animation.constant.ts` |
| Constants | `SCREAMING_SNAKE`, incl. class-string constants and factory functions | `COMMON_SECTION_PADDING`, `GET_BUTTON_STYLE`, `SITE_BASE_URL` |
| Interface files | `<scope>.interface.ts` | `common.interface.ts`, `section.interface.ts` |
| Helper functions | PascalCase arrow consts in `helper.ts` (dominant) | `CreateScrollTrigger`, `NormalizePath`, `IsNavItemActive` |
| SEO functions | camelCase `generate*` / `create*` | `generateFaqSchema`, `createPageMetadata`, `normalizePageMetadata` |
| Local variables / handlers | camelCase; refs end in `Ref`; handlers `handle*` | `containerRef`, `handleNavigate`, `titleAnimation` |
| Global CSS classes | kebab-case, prefixed `skyphr-` (site) or `skyai-` (SkyAI) | `.skyphr-container`, `.skyphr-nav-item`, `.skyai-nav-pill-inner` |
| CSS state classes | `is-*` | `.is-active`, `.is-open`, `.is-dropdown-suppressed` |
| GSAP hook classes | fixed names targeted by `gsap.utils.toArray` | `reveal-text-animation` (headings), `reveal-animation` (blocks), `card-text-reveal` (card text) |
| Section anchor ids | kebab-case from data (`data.id`) | `#ai-agents-automation` |
| Markdown files | kebab-case matching the route | `markdown/hire/hire-nextjs-developers.md` |
| OG images | kebab-case matching the route slug | `og-image/saas-development-services.png` |

---

## 6. Component Template

### 6.1 Card / small component (`app/components/<name>.tsx`)

Server component by default. Add `"use client"` only if it uses hooks, GSAP or browser APIs.

```tsx
// app/components/exampleCard.tsx
import CTAButton from "@/app/components/common/ctaButton";
import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { ExampleCardInterface } from "@/app/utils/interface/common.interface";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

function ExampleCard({ data, className }: ExampleCardInterface) {
  return (
    <article
      className={twMerge(
        "h-full bg-(--about-us-card-bg) border border-(--border-color) p-5 sm:p-7",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <Image
        src={data.imageOptions.imagePath}
        alt={data.imageOptions.alt}
        title={data.imageOptions.alt}
        width={data.imageOptions.width}
        height={data.imageOptions.height}
        loading={data.imageOptions.loading || "lazy"}
        className="w-full h-auto object-cover"
      />
      <h3 className="font-instrument-sans text-2xl font-bold text-(--text-main-color) card-text-reveal">{data.title}</h3>
      <p className="font-instrument-sans text-base text-(--text-secondary-color) pt-3 card-text-reveal">
        {data.description}
      </p>
      <CTAButton btnStyle="CTA_SECONDARY" href={data.cta.href} className="w-full xs:w-fit">
        {data.cta.label}
      </CTAButton>
    </article>
  );
}

export default ExampleCard;
```

```ts
// app/utils/interface/common.interface.ts
export interface ExampleCardInterface {
  data: ExampleCard;      // data shape lives in data.interface.ts / page.interface.ts
  className?: string;
}
```

### 6.2 Section (`app/screens/<name>Section.tsx`)

```tsx
"use client";
import CommonSectionHeader from "@/app/components/common/commonSectionHeader";
import ExampleCard from "@/app/components/exampleCard";
import { gsap } from "@/app/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/app/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { ExampleSectionInterface } from "@/app/utils/interface/section.interface";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

function ExampleSection({ data, classNames }: ExampleSectionInterface) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const titleElements = gsap.utils.toArray(".reveal-text-animation");
      const titleAnimation = COMMON_SCROLL_TRIGGER_ANIMATION({ trigger: containerRef.current, start: "top 70%" });
      gsap.fromTo(titleElements, titleAnimation.FROM, titleAnimation.TO);
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      id={data.id}
      className={twMerge("relative w-full h-auto bg-(--root-white-color)", COMMON_SECTION_PADDING, classNames)}>
      <div className="skyphr-container">
        <CommonSectionHeader header={data?.header} />
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {data.cards.map((card) => (
            <ExampleCard key={card.title} data={card} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExampleSection;
```

Structure rules that match the codebase:
- `"use client"` on line 1 when needed, then imports **sorted alphabetically by path** (`@/app/components…`, `@/app/lib…`, `@/app/utils…`, then packages like `@gsap/react`, `next/image`, `react`, `tailwind-merge`). This is the order in almost every file.
- `function Name(props) {}` declaration, then `export default Name;` at the **bottom** (≈70 files). Not arrow functions, not `export default function`.
- Destructure props in the signature; type them with an interface from `app/utils/interface/`.
- Hooks, then GSAP `useGSAP` with `{ scope: containerRef }`, then `return`.
- Brief comments explaining *why* a layout/animation choice was made are common and welcome.

### 6.3 Page (`app/(page)/<route>/page.tsx`)

```tsx
import JsonLd from "@/app/components/JsonLd";
import { EXAMPLE_PAGE_DATA } from "@/app/content/pageContent/pageData/example.data";
import ExampleSection from "@/app/screens/exampleSection";
import { normalizePageMetadata } from "@/app/utils/seo/metadata";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/app/utils/seo/schema";
import type { Metadata } from "next";

const title = typeof EXAMPLE_PAGE_DATA.metadata?.title === "string" ? EXAMPLE_PAGE_DATA.metadata.title : "Example | Skyphr";
const description = EXAMPLE_PAGE_DATA.metadata?.description ?? "…";
const path = "/example";

export const metadata: Metadata = EXAMPLE_PAGE_DATA.metadata
  ? normalizePageMetadata(EXAMPLE_PAGE_DATA.metadata, path)
  : { title, description };

function ExamplePage() {
  return (
    <>
      <JsonLd
        data={[
          generateWebPageSchema({ title, description, path }),
          generateBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Example", path },
          ]),
        ]}
      />
      {EXAMPLE_PAGE_DATA?.hero && (
        <section className="w-full h-auto">
          <ExampleSection data={EXAMPLE_PAGE_DATA.hero} />
        </section>
      )}
    </>
  );
}

export default ExamplePage;
```

Pages are thin: they only read a data object, render sections conditionally (`DATA?.key && …`), wrap each in `<section className="w-full h-auto">`, and add metadata + JSON-LD.

---

## 7. Checklists

### Add a new page
1. Create `app/(page)/<kebab-route>/page.tsx` using template 6.3.
2. Create `app/content/pageContent/pageData/<camelName>.data.ts` exporting `<NAME>_PAGE_DATA`, typed with an interface (`CommonPageDataInterface` if it reuses standard sections, or a new `<Name>PageDataInterface` in `data.interface.ts`). Include `metadata` (title, description, openGraph, twitter, `alternates.canonical: \`${SITE_BASE_URL}/<route>\``).
   **One data format for every page** (reference: `aboutUs.data.ts`, `contact.data.ts`, `aiVoiceAgent.data.ts`):
   - `metadata` strings are written out inline in `metadata`, `openGraph` and `twitter`, with no `const title` / `const description` at the top of the data file.
   - `hero` always has `header: { title: TextChunk[][], description?: TextChunk[][] }` (one inner array per line; use `variant: "italic"` for the accent word or line). A body link inside a section description is a description chunk with `href` (internal path only, e.g. `{ text: "hire AI developers", href: "/hire/hire-ai-developers" }`; the spaces live in the neighbouring chunks' text): `CommonSectionHeader` and `CaseStudySectionHeader` render it as a `next/link` with `font-semibold underline`, and the markdown mirror writes it as `[text](href)`. Titles ignore `href` and `ctas: CTA[]`. For page-specific extras, extend `HeroSection` (`SkyAiHeroSection` adds `wordmark`/`tags`, `SkyVoiceHeroSection` adds `chip`/`console`). Don't replace `header` with custom fields like `lineOne` or `primaryCta`.
   - The contact form goes in the page's own data as `contactUs: COMMON_CONTACT_US_SECTION_DATA`, and the page renders `<NAME>_PAGE_DATA.contactUs`, not `HOME_PAGE_DATA.contactUs`.
   - Data that only this page uses (e.g. the voice demo call script) stays inline in the page's data file. Only data used by 2+ pages goes in `app/content/pageContent/<name>.data.ts`.
3. Add `public/og-image/<route-slug>.png`.
4. Add `app/content/markdown/<route>.md` (mirror of the page copy) so `/agent/<route>` works.
5. Add the link to `NAVBAR_LINKS_DATA` in `app/content/pageContent/navbar.data.tsx` (this also feeds `app/sitemap.ts`; set `isLink`, `priority`). If the page is linked from elsewhere instead of the header, add it to `EXTRA_PAGE_LINKS_DATA` in `navbar.data.tsx` so it's still in `sitemap.xml`, the `/sitemap` page and the footer.
6. If relevant, update `public/llms.txt`.
7. Reuse `app/screens/common/*` sections (FAQ, ContactUs, ReadyToScale) before writing new ones.

### Add a slug page (hire / services)
1. Add `pageData/<group>/<slug>.data.ts`, register it in `pageData/<group>/index.ts` under the URL slug.
2. Add matching `markdown/<group>/<slug>.md` and `public/og-image/<slug>.png`.
3. `generateStaticParams` picks it up automatically (`dynamicParams = false`).

### Add a blog post
1. Create and publish it in the blog CMS (`pnpm dev` → http://localhost:5175). It saves `data/blogs/<slug>.json` (`seo`, `listing`, `sections`); that file is the **only** source for the post. Don't write posts as TS data files.
2. `/blog` (listing, newest first), the home page "Insights" section (3 newest), `/blog/<slug>` (`generateStaticParams`, `dynamicParams = false`), the sitemap, metadata (`createBlogPostMetadata`) and JSON-LD (`generateBlogPostSchemas`: the CMS `seo.schema.data` as-is (except a BlogPosting/Article `author` whose name matches a person in `founder.data.ts`, which is swapped for that person's canonical node) plus a `BreadcrumbList` / `FAQPage` when it lacks one, else generated) all read it through `app/content/pageContent/pageData/blog/index.ts` at build time. The post date shown on cards and used for sorting is `listing.date`, else the CMS schema's `datePublished`, else the Blog Hero `publishedAt` (DD-MM-YYYY or DD-MM-YY); the CMS has no field for `listing.date`, so fill the Blog Hero date. Commit the JSON and its images in `public/blog/images/`.
3. Blocks: `Blog Hero` (title, byline, hero image), `Text Section` (optional H2 + rich text: paragraphs, H1–H6 sub-headings (toolbar buttons; use H3+ inside a post, since the section heading is already an H2 and the hero holds the page `<h1>`), bullet/numbered lists, bold, links, blockquote for callouts/formulas + an optional comparison table after the text, same format as the `Comparison Table` block, + optional rich text after the table), `Comparison Table` (optional H2 + table pasted into a TEXTAREA: one row per line, cells split by tabs or `|`, first row = header, first column = row labels), `Code Block` (optional H2 + rich-text paragraph, live HTML/CSS/JS run in a sandboxed iframe that can't touch the page, rich-text paragraph; links in the embed open in a new tab, and it can't load outside scripts or send data), `FAQ Section` (optional H2 + the site FAQ accordion with `variant="LINE"`: no background, bottom border only, first question open; question on one line, answer below, blank line between questions; also emitted as `FAQPage` JSON-LD unless the CMS schema already has one) and `Blogs Sidebar`.
4. Sections render through `BLOG_SECTION_COMPONENTS` in `app/screens/blogs/blogArticleScreen.tsx`, keyed by the section `name` in `blog.config.json`. A new blog block needs both: a `blog.config.json` entry and a registry entry. `Blog Hero` is the only hero block; without one the page renders `BlogHero` from `listing` so every post has its `<h1>`.
5. The markdown mirror is generated by the CMS on save, from the `markdown` block in `blog.config.json`: `app/content/markdown/blog/<slug>.md` (served at `/agent/blog/<slug>`) and the list between the `<!-- cms:posts:start -->` / `<!-- cms:posts:end -->` markers in `app/content/markdown/blog.md`. Don't edit either by hand; commit them with the post. A blog block appears in the markdown only if its `blog.config.json` entry has a `markdown` template (`{{field}}` placeholders; blocks without one, like `Blogs Sidebar`, are skipped). To rebuild everything: `node blog-cms/services/scripts/regenerateMarkdown.js blog`.

### Add a new section
1. Define the data shape in `page.interface.ts` (shared) or `data.interface.ts` (page-specific) and add it as an optional key on the page data interface.
2. Add `<Name>SectionInterface` (`data`, `classNames?`) to `section.interface.ts`.
3. Create `app/screens/<name>Section.tsx` (or `screens/common/` if reused) from template 6.2.
4. Put the copy in the page data file, not in the section.
5. Render it on the page inside `{DATA?.key && (<section className="w-full h-auto">…</section>)}`.

### Add a new component
1. Create `app/components/<camelName>.tsx` (or `components/common/` if generic). **Every sub-component (card, item, pill) gets its own file**; don't define extra components inside a section file.
2. Add `<Name>Interface` to `common.interface.ts`.
3. Use tokens (`text-(--…)`), `twMerge`, `next/image`, and `export default` at the bottom.

### Add a color / token
1. Add it to `:root` in `app/styles/globals.css` with a role-based kebab-case name.
2. Add a row to the table in section 3.2 of this file in the same change.

---

## 8. Do's and Don'ts

**Do**
- Use the `:root` tokens through `text-(--text-main-color)`, `bg-(--cta-button-background)`, etc.
- Use `COMMON_SECTION_PADDING`, `COMMON_BORDER_RADIUS`, `GET_BUTTON_STYLE` / `CTAButton` and `.skyphr-container` instead of re-inventing spacing, radius and buttons.
- Import with the `@/app/...` alias.
- Import GSAP from `@/app/lib/gsap`, animate with `useGSAP` + `COMMON_SCROLL_TRIGGER_ANIMATION`.
- Add `data-lenis-prevent` to any inner scrollable panel, or Lenis will scroll the page instead (see `skyAiModal.tsx`).
- Pause any continuous animation loop (rAF, WebGL) when it's off-screen or the tab is hidden, and render a still frame for `prefers-reduced-motion`.
- Keep copy, links, image imports and icons in `app/content/pageContent/`.
- Keep all interfaces in `app/utils/interface/`.
- Use `next/image` with `alt` + `title` for every image; `.webp` in `app/assets/`.
- Give every link (`Link`, `<a>`) a `title`, usually its visible label (SEO audits flag links without one). `CTAButton` and `CtaServiceButton` set it from the label; blog rich-text links get theirs from `SanitizeRichText`.
- Use `twMerge` to combine class strings.
- Add `aria-hidden="true"` to decorative elements and `sr-only` text where meaning is only visual (existing pattern in SkyAI components).
- Respect `prefers-reduced-motion` for new CSS animations (as `globals.css` does for the SkyAI pill).
- Write conventional commits (`feat(sky-ai): add voice agent card`).

**Don't**
- Never hardcode hex/rgb colors in components or screens (`bg-[#5b45f4]`, `stopColor="#3846da"`). Add or reuse a token.
- Never use Tailwind palette colors (`text-gray-800`, `bg-white`, `text-black`) for brand UI; use `--text-main-color`, `--root-white-color`, `--root-black-color`, etc.
- Never reference a CSS variable that isn't declared in `:root` (see 9).
- Don't use relative imports (`./components/...`).
- Don't create CSS Modules, SCSS files or styled-components.
- Don't put copy strings directly in section JSX.
- Don't use `bg-gradient-to-*` (v3) or `[var(--x)]` syntax.
- Don't add raw `<img>` tags.
- Don't import GSAP directly from `"gsap"` in components.
- Don't add image files with spaces or generic names (`Frame 73.png`, `dummy.webp`).
- Don't create folder-per-component (`Button/index.tsx`).
- Don't render HTML from the CMS / `data/blogs/*.json` with `dangerouslySetInnerHTML` unless it went through `SanitizeRichText` first; CMS code that should run goes in the sandboxed `BlogCodeEmbedFrame`, never in `__html`.

---

## 9. Known Inconsistencies

| Issue | Where | Follow going forward |
|---|---|---|
| **Undefined CSS variables** used (render as nothing / fallback) | `--primary-color` in `components/ourProcessCard.tsx`; `--brand-color`, `--muted-color` in `screens/servicesSectionHero.tsx`; `--primary-color-variant` in `screens/aboutSection.tsx`; `--text-black-color` in `app/not-found.tsx` | Only use tokens listed in 3.2. The likely intent is `--cta-button-background` (brand), `--text-secondary-color` (muted), `--root-black-color` / `--text-main-color` (black). Fixing needs sign-off |
| Hardcoded colors in components | See table 3.6 | Tokens only |
| `@media only scree and (max-width: 767px)` typo (rule never applies) | `app/styles/globals.css:208` | Write `only screen` |
| `width: 130 !important` missing unit | `app/styles/globals.css:226`, `:292` | Always add units |
| Export style | 70 files use `function X` + `export default X`; 3 use `export default function` (`webMcpProvider`, `smoothScrollProvider`, `trustedPill`); 2 use named exports (`navbar/skyAiNavPill`, `common/navBarCommonLinkComponent`); `common/inputField` is an arrow const | `function X` + `export default X` at the bottom |
| Blog blocks use a different pattern: `export const UIComponent` + `export const Schema: SectionSchema`, local `type …Props` | `app/components/blog/*.tsx` | Keep this pattern **only** inside `components/blog/` (CMS-style blocks). Everywhere else, use section 6. New blocks still use tokens, Tailwind and `next/image` (reference: `blog/blogHero.tsx`), and get registered in `skyphr-cms-config/blog.config.json` |
| Inline prop types instead of an interface | `heroBgAbstract`, `commonBgAbstract`, `ourTeamIntroCard`, `skyAiTechStrip`, `skyAiSubNav`, `common/sparkleIcon`, `testimonialCard`, `screens/common/commonHirePageHeroSection` | Interface in `app/utils/interface/` |
| Sub-component defined inside another file | `LogoGroup` in `components/skyAiTechStrip.tsx` | Own file in `app/components/` |
| Relative imports | `app/layout.tsx`, `app/not-found.tsx`, `components/ourServiceCardComponent.tsx` | `@/app/...` alias |
| File name casing | `components/JsonLd.tsx` is PascalCase; all others camelCase | camelCase |
| Abbreviated / misspelled file & symbol names | `ourApproachSec.tsx`, `heroSectionEle.tsx`, `ctaServiceBtn.tsx`, `commonContatcUsForm.tsx`, `socilaLinks.data.tsx`, `numberFormate.constants.ts`, `formateAndVerifyPhoneNumber`, `COMMON_REVEL_ANIMATION` | Don't rename existing files without asking; spell new names fully and correctly (`…Section.tsx`, `…Button.tsx`) |
| `ourServiceCardComponent.tsx` has a `Component` suffix | `app/components/` | Don't suffix with `Component` |
| Data file names mix kebab and camel | `our-values.data.tsx`, `service-steps.data.tsx` vs `ourProcess.data.tsx`, `skyAi.data.ts`; slug files are kebab | camelCase for page/shared data files; kebab-case only for slug files under `pageData/<group>/` |
| Service data files lack `.data.ts` | `pageData/service/*.ts` (`ui-ux-service-page.ts`) | Hire files use `<slug>.data.ts`; follow that |
| `.tsx` data files without JSX | some `*.data.tsx` | `.data.ts` unless it contains JSX |
| Constants file suffix | `numberFormate.constants.ts` (plural) vs `*.constant.ts` | `.constant.ts` |
| Helper naming | `CreateScrollTrigger`, `IsOdd` (PascalCase) vs `formateAndVerifyPhoneNumber`, `verifyPhoneNumberLength` (camelCase) in the same file | PascalCase (4 of 6); flag if you disagree |
| Section interfaces end in `Props` instead of `Interface` | `FeaturesIncludeSectionProps`, `WhatWeBuildSectionProps`, `UseCaseSectionProps`, `TechnologyStackSectionProps`, `WhyChooseSectionProps` | `…Interface` (≈25 vs 5) |
| `className` vs `classNames` prop | sections use `classNames`, components use `className` | Keep this split |
| v3 gradient syntax | `bg-gradient-to-br` in `screens/contactUsSection.tsx`, `pageData/skyAi.data.ts` | `bg-linear-to-*` |
| Tailwind palette colors in data | `service-steps.data.tsx` (~96) | Acceptable only for per-item decorative colors in data; never in components |
| Stray / placeholder assets | `app/assets/Frame 73.png` (used in `screens/common/whyChooseSection.tsx`), `dummy.webp`, `dummy-image.webp`, `dummy-testimonial.webp` (used in `trustedPill.tsx`, `testimonial.data.tsx`) | `.webp`, kebab-case, real names, inside `assets/webp/` |
| Duplicate image | `public/varun-patel.webp` == `app/assets/webp/varun-patel.webp` (public copy used by `founder.data.ts` for schema) | Import from `app/assets` for UI; `public/` only for URL-referenced files |
| Page prop type named after wrong page | `services/[slug]/page.tsx` uses `HireFromSkyphrProps` and `hirePageData` | Name props after the page |
| Page data format drift | `skyAi.data.ts` uses `const title` / `const description`; `sky-ai` and `privacy-policy` pages render `HOME_PAGE_DATA.contactUs` | The single format in checklist 7 → "Add a new page" |
| Commented-out sections left in pages | `app/(page)/page.tsx` (testimonials) | Remove or flag rather than adding more |
| Unused env flag | `NEXT_PUBLIC_SHOW_SKYAI_NAV` is in `.env.example` but not read anywhere (pill always renders in `navBar.tsx`) | Check with the team before relying on it |
| Many arbitrary pixel font sizes (`text-[15px]`, `lg:text-[26px]`, ~63 uses) | throughout | Prefer the Tailwind scale; arbitrary sizes only to match a design spec |
| `.gitignore` ignores `*.md` except README | root `.gitignore` | This file, `CLAUDE.md` and `AGENTS.md` are **not tracked by git** until `.gitignore` gets `!PROJECT_CONVENTIONS.md`, `!CLAUDE.md`, `!AGENTS.md` |
