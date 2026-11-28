import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Logo from "../ui/Logo";

// Split-screen layout for sign-up, sign-in, password reset and onboarding.
// Laptop: purple brand panel on the left, form on the right, filling the screen.
// Phone:  a short purple band with the logo and title on top, the form below.
//
// aside = { eyebrow, title, text, points: [{ icon, text }] }
// extra = anything else to show in the purple panel on laptops (e.g. a step list)
// hideBandOnPhone = hide the purple band on phones (onboarding has its own top bar)
export default function AuthLayout({ aside = {}, extra, back, hideBandOnPhone = false, wide = false, children }) {
  const { eyebrow, title, text, points = [] } = aside;

  return (
    <div className={`auth ${hideBandOnPhone ? "auth-no-band" : ""}`}>
      <aside className="auth-aside">
        <div className="auth-aside-inner">
          <Logo light size={34} to="/" />

          <div className="auth-aside-body">
            {eyebrow && <p className="auth-eyebrow">{eyebrow}</p>}
            {title && <h2 className="auth-title">{title}</h2>}
            {text && <p className="auth-text">{text}</p>}

            {points.length > 0 && (
              <ul className="auth-points">
                {points.map(({ icon: Icon, text: pointText }) => (
                  <li key={pointText}>
                    <span className="auth-point-icon"><Icon size={18} /></span>
                    {pointText}
                  </li>
                ))}
              </ul>
            )}
            {extra && <div className="auth-extra">{extra}</div>}
          </div>

          <p className="auth-foot">Your responsibilities matter. But so do you.</p>
        </div>
      </aside>

      <main className="auth-main">
        <div className={`auth-panel ${wide ? "auth-panel-wide" : ""}`}>
          {back && (
            <Link to={back.to} className="btn btn-ghost back-link">
              <ArrowLeft size={18} /> {back.label}
            </Link>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
