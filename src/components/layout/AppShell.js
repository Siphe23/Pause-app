import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Bell, Mic } from "lucide-react";
import { primaryNav, sections, ICON } from "../../config/navigation";
import Logo from "../ui/Logo";

// Finds the label of the page we're on, for screen readers
function usePageTitle() {
  const { pathname } = useLocation();
  const all = [...primaryNav, ...sections.flatMap((s) => s.items)];
  const match = all
    .filter((item) => pathname === item.to || pathname.startsWith(item.to + "/"))
    .sort((a, b) => b.to.length - a.to.length)[0];
  return match ? match.label : "PAUSE";
}

export default function AppShell() {
  const title = usePageTitle();
  const { pathname } = useLocation();
  // The voice button is for adults; hide it on the HER page (already there) and in BUDDY
  const showVoiceButton = !pathname.startsWith("/app/her") && !pathname.startsWith("/app/buddy");

  return (
    <div className="app-shell">
      {/* Side bar: only visible on wide screens (see global.css) */}
      <nav className="side-nav" aria-label="Main">
        <Logo to="/app" size={34} />
        {primaryNav
          .filter((item) => item.to !== "/app/more")
          .map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className="nav-link">
              <Icon {...ICON} aria-hidden="true" /> {label}
            </NavLink>
          ))}
        {sections.map((section) => (
          <div key={section.title}>
            <div className="eyebrow nav-section">{section.title}</div>
            {section.items.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className="nav-link">
                <Icon {...ICON} aria-hidden="true" /> {label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="app-column">
        <header className="topbar">
          <Logo to="/app" size={30} className="topbar-logo" />
          <p className="topbar-title visually-hidden">{title}</p>
          <div className="topbar-actions">
            <NavLink to="/app/notifications" className="icon-btn" aria-label="Notifications">
              <Bell size={22} strokeWidth={ICON.strokeWidth} />
            </NavLink>
          </div>
        </header>

        <main className="app-main" id="main">
          <Outlet />
        </main>
      </div>

      {showVoiceButton && (
        <NavLink to="/app/her" className="voice-fab" aria-label="Talk to PAUSE">
          <Mic size={22} /> Talk
        </NavLink>
      )}

      {/* Bottom bar: only visible on phones */}
      <nav className="bottom-nav" aria-label="Main">
        {primaryNav.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}>
            <span className="nav-icon"><Icon size={22} strokeWidth={ICON.strokeWidth} aria-hidden="true" /></span>
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
