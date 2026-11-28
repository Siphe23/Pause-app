import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";

const themes = [
  { value: "system", label: "Match my phone", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

// Reads/saves the theme choice on this device only
function loadTheme() {
  try { return localStorage.getItem("pause-theme") || "system"; } catch { return "system"; }
}

export function applyTheme(value) {
  if (value === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", value);
}

export default function Settings() {
  const [theme, setTheme] = useState(loadTheme);

  useEffect(() => {
    applyTheme(theme);
    try { localStorage.setItem("pause-theme", theme); } catch { /* storage unavailable — fine */ }
  }, [theme]);

  return (
    <div className="stack">
      <PageHeader title="Settings" subtitle="Make PAUSE work the way you do." />

      <section className="card">
        <h3>Appearance</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {themes.map(({ value, label, icon: Icon }) => (
            <label key={value} className="tile-link" style={{ cursor: "pointer", borderColor: theme === value ? "var(--primary)" : undefined }}>
              <input type="radio" name="theme" value={value} checked={theme === value} onChange={() => setTheme(value)} style={{ accentColor: "var(--primary)" }} />
              <Icon size={20} /> {label}
            </label>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Language, voice and reminders</h3>
        <p className="muted small" style={{ margin: 0 }}>
          Preferred language, voice or text mode and reminder times are set during onboarding (Phase 3) and saved to your profile (Phase 4).
        </p>
      </section>
    </div>
  );
}
