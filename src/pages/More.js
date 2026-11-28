import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { sections } from "../config/navigation";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

// The "More" tab on phones: links to every other page
export default function More() {
  const navigate = useNavigate();
  async function handleSignOut() {
    await signOut(auth);
    navigate("/", { replace: true });
  }
  return (
    <div className="stack">
      <h1>More</h1>
      {sections.map((section) => (
        <section key={section.title}>
          <div className="eyebrow" style={{ marginBottom: 8 }}>{section.title}</div>
          <div className="card" style={{ padding: "4px 16px" }}>
            <ul className="list">
              {section.items.map(({ to, label, icon: Icon }) => (
                <li key={to} className="list-item">
                  <span className="tile-icon" style={{ width: 36, height: 36 }}><Icon size={18} /></span>
                  <Link to={to}>{label}</Link>
                  <ChevronRight size={18} className="muted" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <button type="button" className="btn btn-secondary btn-block" onClick={handleSignOut}>Sign out</button>
    </div>
  );
}
