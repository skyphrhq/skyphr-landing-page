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
        <span aria-hidden="true" className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-(--root-white-color) text-(--cta-button-background) flex items-center justify-center absolute top-1/2 -left-full -translate-y-1/2 group-hover/btn:left-1.5 transition-all duration-300">
          {icon}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={twMerge(
            "absolute top-1/2 right-6 -translate-y-1/2 w-2 h-2 min-w-2 min-h-2 block rounded-full group-hover/btn:min-w-full group-hover/btn:min-h-full  group-hover/btn:right-0 transition-all duration-300",
            theme === "DARK" ? "bg-(--root-white-color)" : "bg-(--root-black-color)",
          )}></span>
      )}
      <span className={childrenWrapper}>
        {children}
        {target === "_blank" ? <span className="sr-only"> {NEW_TAB_SR_LABEL}</span> : null}
      </span>
      {btnStyle === "CTA_PRIMARY" ? (
        <span aria-hidden="true" className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-(--root-white-color) text-(--cta-button-background) flex items-center justify-center absolute top-1/2 right-1.5 -translate-y-1/2 group-hover/btn:translate-x-[130%] transition-all duration-300">
          {icon}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={twMerge(
            "absolute top-1/2 right-6 -translate-y-1/2 min-w-0 min-h-0  block rounded-full group-hover/btn:min-h-2.5 group-hover/btn:min-w-2.5  transition-all duration-500 z-10",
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
