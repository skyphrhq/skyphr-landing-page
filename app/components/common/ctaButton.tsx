import { GET_BUTTON_STYLE, NEW_TAB_SR_LABEL } from "@/app/utils/constants/common.constant";
import { ButtonEleInterface } from "@/app/utils/interface/common.interface";
import { GoArrowUpRight } from "react-icons/go";
import { twMerge } from "tailwind-merge";

function CTAButton({
  children,
  btnStyle,
  className,
  href,
  target,
  rel,
  theme = "DARK",
  icon = <GoArrowUpRight className="font-semibold" />,
  ...props
}: ButtonEleInterface) {
  const { parentWrapper, childrenWrapper } = GET_BUTTON_STYLE(btnStyle, theme);
  const title = typeof props.title === "string" ? props.title : typeof children === "string" ? children : undefined;

  let wrapperElem: React.ElementType = "button";
  if (href) wrapperElem = "a";
  const Tag = wrapperElem as React.ElementType;

  return (
    <Tag {...props} href={href} target={target} rel={rel} title={title} className={twMerge(parentWrapper, className)}>
      {btnStyle === "CTA_PRIMARY" ? (
        // Slides in from just outside the left edge: animates translate (compositor), not `left`
        <span aria-hidden="true" className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-(--root-white-color) text-(--cta-button-background) flex items-center justify-center absolute top-1/2 left-1.5 -translate-y-1/2 -translate-x-[calc(100%+0.5rem)] group-hover/btn:translate-x-0 transition-[translate] duration-300 ease-(--ease-out)">
          {icon}
        </span>
      ) : (
        // The resting dot and the hover fill are one shape: a clip-path circle (centred on the dot) that grows to cover
        // the button. clip-path is compositor-friendly; the old version animated min-width/min-height (layout every frame).
        <span
          aria-hidden="true"
          className={twMerge(
            "absolute inset-0 block rounded-full [clip-path:circle(4px_at_calc(100%-28px)_50%)] group-hover/btn:[clip-path:circle(150%_at_calc(100%-28px)_50%)] transition-[clip-path] duration-300 ease-(--ease-out)",
            theme === "DARK" ? "bg-(--root-white-color)" : "bg-(--root-black-color)",
          )}></span>
      )}
      <span className={childrenWrapper}>
        {children}
        {target === "_blank" ? <span className="sr-only"> {NEW_TAB_SR_LABEL}</span> : null}
      </span>
      {btnStyle === "CTA_PRIMARY" ? (
        <span aria-hidden="true" className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-(--root-white-color) text-(--cta-button-background) flex items-center justify-center absolute top-1/2 right-1.5 -translate-y-1/2 group-hover/btn:translate-x-[130%] transition-[translate] duration-300 ease-(--ease-out)">
          {icon}
        </span>
      ) : (
        // Contrast dot that appears on top of the fill: scale + opacity from 0.2 (never scale(0)), not min-width/min-height
        <span
          aria-hidden="true"
          className={twMerge(
            "absolute top-1/2 right-6 -translate-y-1/2 size-2.5 block rounded-full scale-[0.2] opacity-0 group-hover/btn:scale-100 group-hover/btn:opacity-100 transition-[scale,opacity] duration-300 ease-(--ease-out) z-10",
            theme === "DARK" ? "bg-(--root-black-color)" : "bg-(--root-white-color)",
          )}></span>
      )}
      {/* Outline drawn above the hover fill, so the fill's anti-aliased curved edge can't thicken the line at the rounded ends */}
      {btnStyle === "CTA_SECONDARY" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-(--root-black-color) pointer-events-none z-20"></span>
      )}
    </Tag>
  );
}

export default CTAButton;
