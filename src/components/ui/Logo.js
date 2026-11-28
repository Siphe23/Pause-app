import { useId } from "react";
import { Link } from "react-router-dom";

// The PAUSE logo: a heart (care and wellbeing) holding two rounded pause bars.
// size  = height in pixels of the mark
// light = use on dark/purple backgrounds
// to    = make it a link (e.g. back to the dashboard)
// markOnly = show only the symbol, no "PAUSE" word
export function LogoMark({ size = 32, light = false, title = "PAUSE logo" }) {
  // Each logo needs its own gradient id, otherwise a hidden logo can make visible ones blank
  const id = "pause-grad-" + useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {light ? (
            <>
              <stop offset="0" stopColor="#FFF9F0" />
              <stop offset="1" stopColor="#F0EAFE" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#8A5CCC" />
              <stop offset="1" stopColor="#4B2D73" />
            </>
          )}
        </linearGradient>
      </defs>
      {/* Heart */}
      <path
        d="M32 57C30.6 57 29.3 56.5 28.2 55.6C15.4 45.2 5 35.6 5 22.8C5 13.5 12 6.5 20.7 6.5C25.4 6.5 29.4 8.7 32 12.2C34.6 8.7 38.6 6.5 43.3 6.5C52 6.5 59 13.5 59 22.8C59 35.6 48.6 45.2 35.8 55.6C34.7 56.5 33.4 57 32 57Z"
        fill={`url(#${id})`}
      />
      {/* Pause bars */}
      <rect x="23" y="19" width="6.5" height="22" rx="3.25" fill={light ? "#4B2D73" : "#FFF9F0"} />
      <rect x="34.5" y="19" width="6.5" height="22" rx="3.25" fill={light ? "#4B2D73" : "#FFF9F0"} />
    </svg>
  );
}

export default function Logo({ size = 32, light = false, to, markOnly = false, className = "" }) {
  const content = (
    <>
      <LogoMark size={size} light={light} title={markOnly ? "PAUSE" : ""} />
      {!markOnly && (
        <span className="logo-word" style={{ fontSize: size * 0.62 }}>PAUSE</span>
      )}
    </>
  );
  const classes = `logo ${light ? "logo-light" : ""} ${className}`;

  return to ? (
    <Link to={to} className={classes} aria-label="PAUSE home">{content}</Link>
  ) : (
    <span className={classes}>{content}</span>
  );
}
