import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Figma: Loading state — swaps children for ellipsis SVG, sets aria-busy */
  loading?: boolean;
  children?: ReactNode;
}

const LoadingDots = () => (
  <svg className="ds-button__loading" viewBox="0 0 36 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="4" cy="4" r="4" fill="currentColor" />
    <circle cx="18" cy="4" r="4" fill="currentColor" />
    <circle cx="32" cy="4" r="4" fill="currentColor" />
  </svg>
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "m", hasIcon = false, loading = false, className, children, type = "button", disabled, ...rest },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    loading && "ds-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <LoadingDots /> : children}
    </button>
  );
});
