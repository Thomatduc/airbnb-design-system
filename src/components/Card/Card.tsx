import { forwardRef, type HTMLAttributes, type ReactNode, type ButtonHTMLAttributes } from "react";
import "./Card.css";

// ── Base Card ────────────────────────────────────────────────────────────────────
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={["ds-card", className].filter(Boolean).join(" ")} data-testid="ds-card" {...rest}>
      {children}
    </div>
  );
});

// ── Card.Image ───────────────────────────────────────────────────────────────────
export interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  aspectRatio?: "square" | "wide" | "auto";
}

const CardImage = forwardRef<HTMLDivElement, CardImageProps>(function CardImage(
  { className, src, alt = "", aspectRatio = "wide", style, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={["ds-card__image", `ds-card__image--${aspectRatio}`, className].filter(Boolean).join(" ")}
      style={style}
      data-testid="ds-card-image"
      {...rest}
    >
      {src ? <img src={src} alt={alt} className="ds-card__img" /> : null}
    </div>
  );
});

// ── Card.Heart ───────────────────────────────────────────────────────────────────
export interface CardHeartProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

const CardHeart = forwardRef<HTMLButtonElement, CardHeartProps>(function CardHeart(
  { className, active = false, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={["ds-card__heart", active && "ds-card__heart--active", className].filter(Boolean).join(" ")}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      data-testid="ds-card-heart"
      {...rest}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
          fill={active ? "var(--color-text)" : "rgba(0,0,0,0.3)"}
          stroke="var(--color-bg)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
});

// ── Card.Info ────────────────────────────────────────────────────────────────────
export interface CardInfoProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  subtitle?: ReactNode;
  dates?: ReactNode;
}

const CardInfo = forwardRef<HTMLDivElement, CardInfoProps>(function CardInfo(
  { className, title, subtitle, dates, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={["ds-card__info", className].filter(Boolean).join(" ")} data-testid="ds-card-info" {...rest}>
      <div className="ds-card__info-title">{title}</div>
      {subtitle ? <div className="ds-card__info-subtitle">{subtitle}</div> : null}
      {dates ? <div className="ds-card__info-dates">{dates}</div> : null}
    </div>
  );
});

// ── Card.Price ───────────────────────────────────────────────────────────────────
export interface CardPriceProps extends HTMLAttributes<HTMLDivElement> {
  amount: ReactNode;
  unit?: ReactNode;
  original?: ReactNode;
}

const CardPrice = forwardRef<HTMLDivElement, CardPriceProps>(function CardPrice(
  { className, amount, unit, original, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={["ds-card__price", className].filter(Boolean).join(" ")} data-testid="ds-card-price" {...rest}>
      {original ? <span className="ds-card__price-original">{original}</span> : null}
      <span className="ds-card__price-amount">{amount}</span>
      {unit ? <span className="ds-card__price-unit">{unit}</span> : null}
    </div>
  );
});

// ── Card.Rating ──────────────────────────────────────────────────────────────────
export interface CardRatingProps extends HTMLAttributes<HTMLDivElement> {
  value: number | string;
}

const CardRating = forwardRef<HTMLDivElement, CardRatingProps>(function CardRating(
  { className, value, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={["ds-card__rating", className].filter(Boolean).join(" ")} data-testid="ds-card-rating" {...rest}>
      <svg width="14" height="13.36" viewBox="0 0 13.9913 13.3556" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" fill="currentColor"/>
      </svg>
      <span className="ds-card__rating-value">{value}</span>
    </div>
  );
});

// ── Card.Badge ───────────────────────────────────────────────────────────────────
export interface CardBadgeProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

const CardBadge = forwardRef<HTMLDivElement, CardBadgeProps>(function CardBadge(
  { className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={["ds-card__badge", className].filter(Boolean).join(" ")} data-testid="ds-card-badge" {...rest}>
      {children}
    </div>
  );
});

// ── Compound export ──────────────────────────────────────────────────────────────
export const CardCompound = Object.assign(Card, {
  Image: CardImage,
  Heart: CardHeart,
  Info: CardInfo,
  Price: CardPrice,
  Rating: CardRating,
  Badge: CardBadge,
});

export { CardCompound as default };
