import SKY_ORB_VIDEO_POSTER from "@/app/assets/webp/video-poster/sky-orb-video-poster.webp";
import { VideoOptionsInterface } from "@/app/utils/interface/page.interface";
import { twMerge } from "tailwind-merge";

export const GET_BUTTON_STYLE = (btnStyle: "CTA_PRIMARY" | "CTA_SECONDARY", theme?: "LIGHT" | "DARK") => {
  switch (btnStyle) {
    case "CTA_PRIMARY":
      return {
        parentWrapper:
          "px-6 min-w-[270px] min-h-[45px] py-2.5 bg-(--cta-button-background) text-(--root-white-color) font-instrument-sans text-sm sm:text-base rounded-full border-0 outline-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background) font-semibold flex items-center justify-between gap-4 group/btn overflow-hidden relative cursor-pointer ring-[1px] ring-(--cta-button-background) pr-13",
        childrenWrapper: "group-hover/btn:translate-x-8 transition-all duration-300",
      };
    case "CTA_SECONDARY":
      return {
        parentWrapper: twMerge(
          "px-6 min-w-[170px] py-2.5 min-h-[45px] font-instrument-sans text-sm sm:text-base rounded-full border-0 outline-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background) font-semibold group/btn overflow-hidden relative cursor-pointer flex items-center justify-between gap-6 pr-10",
          theme === "DARK"
            ? "bg-(--root-black-color) text-(--root-white-color)"
            : "bg-(--root-white-color) text-(--root-black-color)",
        ),
        childrenWrapper: twMerge(
          "relative z-10  transition-all duration-300 w-fit-content",
          theme === "DARK" ? "group-hover/btn:text-(--root-black-color)" : "group-hover/btn:text-(--root-white-color)",
        ),
      };
  }
};

export const COMMON_BORDER_RADIUS = "rounded-lg md:rounded-xl lg:rounded-2xl";

export const COMMON_SECTION_PADDING = "py-15! md:py-20! xl:py-37.5!";

export const COMMON_SECTION_TITLE_FONT_SIZE = "text-[28px] md:text-3xl lg:text-[32px] xmd:text-[40px] xl:text-[45px] 2xl:text-[55px]"

// Below md a multi-row title (TextChunk[][]) reads as one sentence: the heading becomes a block, its rows go inline
// (keep a {" "} after each row), so words wrap naturally instead of every row / flex item stacking on its own line
export const MOBILE_TITLE_FLOW = {
  HEADING: "max-md:block",
  ROW: "max-md:inline",
  // For chunks GSAP reveals with a y transform: plain inline elements ignore transforms
  ANIMATED_CHUNK: "max-md:inline-block",
  // Italic Playfair glyphs lean into the following word space; this puts the visible gap back
  ITALIC_SPACE: "max-md:mr-[0.12em]",
  // Same, for italic chunks that already use `px-[0.2em] -mx-[0.2em]` (dropping the negative margin frees the gap)
  ITALIC_SPACE_PADDED: "max-md:mr-0",
} as const;

// Section titles as plain inline text (CommonSectionHeader, CaseStudySectionHeader, ReadyToScaleSection). Flex rows
// make every word block-level, so innerText / text extractors got one word per line; inline rows read as one sentence.
// Rows break from md via `.skyphr-title-row` (globals.css); keep a {" "} after every chunk and row, it's the word space
export const TITLE_TEXT_FLOW = {
  HEADING: "block text-center lg:[word-spacing:0.12em]",
  ROW: "inline skyphr-title-row",
  // inline-block so GSAP's y reveal still applies (transforms ignore plain inline elements)
  CHUNK: "inline-block",
  // Italic Playfair glyphs lean into the next word space; this gives the gap back
  ITALIC_SPACE: "mr-[0.12em]",
} as const;

// Tailwind v4 hover translate uses the `translate` property, so it doesn't fight GSAP's reveal transform
export const SKYAI_SERVICE_CARD_BASE =
  "reveal-animation h-full flex flex-col rounded-[20px] p-6 md:p-8 transition-[translate,background-color,border-color] duration-200 hover:-translate-y-0.5";

// Sky's live demo line. `display` is shown to people in the local Indian format (leading 0, no +91, since most
// Indian callers write it that way); `e164` is used for tel: links so the call also works from outside India.
// Used by the /ai-voice-agent hero and the Sky card on /sky-ai ("Try Sky" call button).
export const SKY_VOICE_PHONE_NUMBER = {
  display: "022 6423 2076",
  e164: "+912264232076",
};

// Looping, muted orb video in the /ai-voice-agent call demo (720x720, played by HeroVideo)
export const SKY_VOICE_ORB_VIDEO: VideoOptionsInterface = {
  src: "/videos/sky-orb-video.mp4",
  poster: SKY_ORB_VIDEO_POSTER,
  width: 720,
  height: 720,
  alt: "Sky, the Skyphr AI voice agent",
};

// From this width the /ai-voice-agent demo video starts as a mini player and grows on scroll (same as --breakpoint-xlg)
export const SKY_VOICE_DEMO_VIDEO_EXPAND_MIN_WIDTH = 1200;
// The mini player on load: 300px wide (16:9), 50px from the right and bottom of the screen
// Call flow step bar (below lg)
export const SKY_VOICE_CALL_FLOW_LABELS = {
  steps: "Call steps",
  stepOf: (step: number, total: number) => `Step ${step} of ${total}`,
};

export const SKY_VOICE_DEMO_VIDEO_MINI = { width: 300, offset: 50 };

export const SKY_AI_CONSULTATION_URL = "https://cal.com/skyphr/sky-demo";

export const SITE_BASE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? "https://skyphr.com").replace(
  /\/$/,
  "",
);

// Below this width the navbar is the mobile drawer (same breakpoint as the navbar CSS in globals.css)
export const NAV_MOBILE_MEDIA_QUERY = "(max-width: 991px)";

// How long the desktop mega panel stays open after the mouse leaves, so crossing the gap to it doesn't flicker
export const NAV_PANEL_CLOSE_DELAY_MS = 150;

// Hover intent: with a panel open, another trigger has to be hovered this long before its panel replaces it,
// so moving diagonally from a link into the open panel doesn't switch panels on the way
export const NAV_PANEL_SWITCH_DELAY_MS = 120;

// Blog Code Block embeds: iframe height until the embed reports its own, and the most it may grow to
export const BLOG_EMBED_INITIAL_HEIGHT = 480;
export const BLOG_EMBED_MAX_HEIGHT = 4000;
// Accessible name of a Code Block iframe when the block has no heading or language label
export const BLOG_EMBED_DEFAULT_TITLE = "Interactive example";

// Section heading size for pages whose own <h1> must stay the largest heading (e.g. blog posts): every breakpoint is
// set so it overrides the larger default sizes through twMerge
export const COMPACT_SECTION_HEADING_CLASS = "text-2xl md:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl";

// Category heading inside a navbar mega panel pane (link-list columns and product-card categories)
export const NAV_MEGA_PANEL_HEADING_CLASS =
  "block pb-3 border-b border-(--border-color) font-instrument-sans text-sm font-semibold text-(--text-main-color)";

// Screen-reader text for links that open in a new tab (the ↗ arrow alone isn't announced)
export const NEW_TAB_SR_LABEL = "(opens in a new tab)";
// Badge on a navbar product card when its page is the current one
export const NAV_CURRENT_PAGE_LABEL = "Current page";
// Labels inside the mini product previews on the navbar product cards. Decorative (aria-hidden): the card's name and
// description carry the meaning. SkyLens scores are an illustration of the report, not a real audit
export const NAV_PRODUCT_PREVIEW_LABELS = {
  SKY: { LIVE: "Live call", BOOKED: "Appointment booked" },
  SKY_LENS: {
    URL: "yoursite.com",
    SCORES: [
      { LABEL: "Perf", VALUE: 94 },
      { LABEL: "SEO", VALUE: 100 },
      { LABEL: "UX", VALUE: 97 },
    ],
  },
};

// Christmas theme window, inclusive (month 1-12). It wraps the new year, so it ends on 1 January and switches off by
// itself after that: no deploy needed to turn it on or off
export const CHRISTMAS_SEASON = {
  START: { MONTH: 12, DAY: 1 },
  END: { MONTH: 1, DAY: 1 },
};

// Runs in <head> before first paint: marks <html> during the season so the server-rendered festive pieces show
// without a layout shift. Outside the season they stay `display: none` (see app/styles/christmas.css)
export const CHRISTMAS_PRE_PAINT_SCRIPT = `try{var d=new Date(),v=(d.getMonth()+1)*100+d.getDate();if(v>=${
  CHRISTMAS_SEASON.START.MONTH * 100 + CHRISTMAS_SEASON.START.DAY
}||v<=${CHRISTMAS_SEASON.END.MONTH * 100 + CHRISTMAS_SEASON.END.DAY})document.documentElement.setAttribute("data-skyphr-christmas","")}catch(e){}`;

// Hero snowfall flakes. Fixed values (not Math.random) so server and client HTML match. Negative delays spread the
// flakes over the hero on first paint instead of all starting at the top
export const CHRISTMAS_SNOWFLAKES = Array.from({ length: 24 }, (_, index) => {
  const duration = 14 + ((index * 7) % 10);
  return {
    left: `${(index * 41 + 7) % 100}%`,
    size: `${3 + (index % 4)}px`,
    opacity: 0.35 + (index % 3) * 0.1,
    duration: `${duration}s`,
    delay: `-${(index * 13) % duration}s`,
    drift: `${(index % 2 === 0 ? 1 : -1) * (12 + (index % 3) * 10)}px`,
  };
});

// SkyAI navbar pill, Christmas season: each hover flips it white <-> red, with Santa's sleigh pulling the new colour in
// (SkyAiNavPill). The easing is read from the `--ease-in-out` token; the fallback is the same curve
export const CHRISTMAS_PILL_FLIP = {
  HOVER_QUERY: "(hover: hover) and (pointer: fine)",
  REDUCED_MOTION_QUERY: "(prefers-reduced-motion: reduce)",
  DURATION_MS: 900,
  FADE_MS: 200,
  FALLBACK_EASING: "cubic-bezier(0.77, 0, 0.175, 1)",
};
