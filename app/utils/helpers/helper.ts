import { NAVBAR_LINKS_DATA } from "@/app/content/pageContent/navbar.data";
import { PHONE_NUMBER_FORMATE } from "@/app/utils/constants/numberFormate.constants";
import { FaqCommonCardData, NavbarLinksInterface } from "@/app/utils/interface/data.interface";
import { isValidElement, type ReactNode } from "react";

export const CreateScrollTrigger = ({
  trigger,
  start = "top 80%",
  end = "bottom top",
  markers = false,
}: {
  trigger: Element | string;
  start?: string;
  end?: string;
  markers?: boolean;
}) => ({
  trigger,
  start,
  end,
  markers,
  toggleActions: "play none none none",
});

export const IsOdd = (index: number): boolean => index % 2 !== 0;

// 75 -> "01:15"
export const FormatCallTime = (totalSeconds: number) =>
  `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(totalSeconds % 60).padStart(2, "0")}`;

// Client-only: call from effects or event handlers, never during render (the server has no window)
export const PrefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// For useSyncExternalStore(SubscribeReducedMotion, PrefersReducedMotion, () => false): reads the setting during
// render (no setState in an effect) and updates if the visitor changes it
export const SubscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// "2026-09-21T09:00:00+05:30" -> "Sep 21, 2026". Uses the date part only, so the day never shifts with the timezone
export const FormatBlogDate = (isoDate: string) => {
  const datePart = isoDate.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return "";

  return new Date(`${datePart}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

export const NormalizePath = (path: string) => {
  if (path === "/") {
    return path;
  }

  return path.replace(/\/$/, "");
};

// The nav item with this id at any depth (e.g. "our-products" inside Company), or undefined
export const FindNavItem = (items: NavbarLinksInterface[], id: string): NavbarLinksInterface | undefined => {
  for (const item of items) {
    if (item.id === id) return item;
    const found = FindNavItem(item.dropDown ?? [], id);
    if (found) return found;
  }
  return undefined;
};

export const IsNavItemActive = (item: NavbarLinksInterface, pathname: string) => {
  const currentPath = NormalizePath(pathname);
  const itemPath = NormalizePath(item?.href);
  const isCurrentItemActive =
    itemPath === "/" ? currentPath === itemPath : currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  const isChildActive = item?.dropDown?.some((dropdownItem) => IsNavItemActive(dropdownItem, pathname));

  return isCurrentItemActive || isChildActive;
};

export const formateAndVerifyPhoneNumber = (number: string, countryCode: string) => {
  if (!countryCode) return number;

  const upperCountryCode = countryCode.toUpperCase();
  const format = PHONE_NUMBER_FORMATE[upperCountryCode];

  if (!format) return number;

  const digits = number.replace(/\D/g, "");
  let digitIndex = 0;
  let formattedNumber = "";

  for (const character of format) {
    if (character === "0") {
      if (digitIndex >= digits.length) break;

      formattedNumber += digits[digitIndex];
      digitIndex += 1;
    } else if (digitIndex < digits.length) {
      formattedNumber += character;
    }
  }

  return formattedNumber.replace(/\D+$/, "");
};

export const verifyPhoneNumberLength = (phoneNumber: string, countryCode: string): boolean => {
  if (!countryCode) return false;

  const upperCountryCode = countryCode.toUpperCase();
  const format = PHONE_NUMBER_FORMATE[upperCountryCode];

  if (!format) return true;

  const expectedLength = format.replace(/\D/g, "").length;
  const rowPhoneNumber = phoneNumber.replace(/\D/g, "");

  return rowPhoneNumber.length === expectedLength;
};

// "ai-ml-services" -> the service links listed under that group in the navbar's Services dropdown
export const GetServiceNavLinks = (groupId: string) =>
  NAVBAR_LINKS_DATA.find((link) => link.id === "services")
    ?.dropDown.find((group) => group.id === groupId)
    ?.dropDown.filter((link) => link.isLink) ?? [];

// Plain text of a ReactNode (FAQ answers are JSX): used for JSON-LD answers and for searching answers on /faq
export const GetNodeText = (node: ReactNode): string => {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }

  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  // Joined with no separator, like the rendered text: JSX writes its word spaces as explicit {" "} children, and an extra
  // space here put a gap before punctuation after a link ("call ." for `call</a>.`), so FAQ JSON-LD didn't match the page
  if (Array.isArray(node)) {
    return node.map(GetNodeText).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return GetNodeText(node.props.children);
  }

  return "";
};

// FAQ entries picked by question from an existing faq.data.tsx array, in the order given, so a page reuses the copy
// instead of duplicating it. A question that no longer exists fails the build rather than silently dropping out.
export const PickFaqItems = (items: FaqCommonCardData[], questions: string[]): FaqCommonCardData[] =>
  questions.map((question) => {
    const item = items.find((faq) => faq.question.trim() === question);

    if (!item) {
      throw new Error(`PickFaqItems: no FAQ with the question "${question}"`);
    }

    return { ...item, question: item.question.trim() };
  });

// "09:30" -> 570 minutes from midnight; "24:00" -> 1440 (end of day)
export const TimeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return (hours || 0) * 60 + (minutes || 0);
};

// Union of time ranges in minutes: sorted, with overlapping or touching ranges merged into one
export const MergeTimeRanges = (ranges: [number, number][]) => {
  const sorted = [...ranges].filter(([start, end]) => end > start).sort((a, b) => a[0] - b[0]);
  return sorted.reduce<[number, number][]>((merged, [start, end]) => {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
    return merged;
  }, []);
};
