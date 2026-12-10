import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./DashedBorder.css";

export interface DashedBorderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  borderColor?: string;
  borderRadius?: string;
}

export const DashedBorder = forwardRef<HTMLDivElement, DashedBorderProps>(function DashedBorder(
  { className, children, borderColor, borderRadius, style, ...rest },
  ref,
) {
  const customStyle = {
    ...style,
    ...(borderColor ? { "--dashed-border-color": borderColor } : {}),
    ...(borderRadius ? { "--dashed-border-radius": borderRadius } : {}),
  } as React.CSSProperties;

  return (
    <div
      ref={ref}
      className={["ds-dashed-border", className].filter(Boolean).join(" ")}
      style={customStyle}
      data-testid="ds-dashed-border"
      {...rest}
    >
      {children}
    </div>
  );
});
