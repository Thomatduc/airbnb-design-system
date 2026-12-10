import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./TopNav.css";
import logoSrc from "./logo.png";

export interface TopNavProps extends HTMLAttributes<HTMLElement> {
  onSearchClick?: () => void;
  onProfileClick?: () => void;
  onHostClick?: () => void;
}

function SearchIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#FF385C" />
      <circle cx="15" cy="15" r="4" stroke="white" strokeWidth="2" />
      <line x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" stroke="white" strokeWidth="2" />
    </svg>
  );
}

function Divider() {
  return (
    <svg width="24" height="1" viewBox="0 0 24 1" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="ds-topnav__divider-line">
      <line y1="0.5" x2="24" y2="0.5" stroke="#EBEBEB" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="8" cy="8" r="7.5" stroke="#222222" />
      <ellipse cx="5" cy="8" rx="2.5" ry="7.5" stroke="#222222" />
      <line x1="0" y1="9" x2="16" y2="9" stroke="#222222" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line y1="0.75" x2="14" y2="0.75" stroke="#222222" strokeWidth="1.5" />
      <line y1="4.75" x2="14" y2="4.75" stroke="#222222" strokeWidth="1.5" />
      <line y1="8.75" x2="14" y2="8.75" stroke="#222222" strokeWidth="1.5" />
    </svg>
  );
}

function ProfileCircle() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="15" cy="15" r="15" fill="#717171" />
    </svg>
  );
}

function ProfileSilhouette() {
  return (
    <svg width="23" height="34" viewBox="0 0 22.5 33.75" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="11.25" cy="6.5625" r="6.5625" fill="white" />
      <circle cx="11.25" cy="22.5" r="11.25" fill="white" />
    </svg>
  );
}

function ProfileDot() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="6" cy="6" r="5.5" fill="#FF385C" stroke="white" />
    </svg>
  );
}

export const TopNav = forwardRef<HTMLElement, TopNavProps>(function TopNav(
  { onSearchClick, onProfileClick, onHostClick, className, ...rest },
  ref,
) {
  const classes = ["ds-topnav", className].filter(Boolean).join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="ds-topnav" {...rest}>
      <img src={logoSrc} alt="Airbnb" className="ds-topnav__logo" />

      <button type="button" className="ds-topnav__search" onClick={onSearchClick} aria-label="Search stays">
        <span className="ds-topnav__search-labels">
          <span className="ds-topnav__search-label">Anywhere</span>
          <span className="ds-topnav__divider">
            <Divider />
          </span>
          <span className="ds-topnav__search-label">Any week</span>
          <span className="ds-topnav__divider">
            <Divider />
          </span>
          <span className="ds-topnav__search-label ds-topnav__search-label--tertiary">Add guests</span>
        </span>
        <span className="ds-topnav__search-icon">
          <SearchIcon />
        </span>
      </button>

      <div className="ds-topnav__right">
        <button type="button" className="ds-topnav__host" onClick={onHostClick}>
          Become a Host
        </button>
        <button type="button" className="ds-topnav__menu" onClick={onProfileClick} aria-label="User menu">
          <span className="ds-topnav__globe">
            <GlobeIcon />
          </span>
          <span className="ds-topnav__profile">
            <ProfileCircle />
            <ProfileSilhouette />
            <span className="ds-topnav__profile-dot">
              <ProfileDot />
            </span>
          </span>
        </button>

      </div>
    </nav>
  );
});
