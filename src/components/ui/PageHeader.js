import { LogoMark } from "./Logo";

// The title block at the top of each page.
// brand = show the PAUSE logo mark beside the eyebrow (used on HER, HOME, BUDDY)
export default function PageHeader({ eyebrow, title, subtitle, action, brand = false }) {
  return (
    <div className="page-header card-header" style={{ alignItems: "flex-end" }}>
      <div>
        {eyebrow && (
          <div className={`eyebrow ${brand ? "brand-eyebrow" : ""}`}>
            {brand && <LogoMark size={20} title="" />}
            {eyebrow}
          </div>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
