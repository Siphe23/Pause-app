import { useNavigate } from "react-router-dom";
import { Heart, House, GraduationCap, CheckCircle } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import { LogoMark } from "../../components/ui/Logo";

const labels = {
  her: { title: "PAUSE HER added", icon: Heart },
  home: { title: "PAUSE HOME added", icon: House },
  buddy: { title: "PAUSE BUDDY added", icon: GraduationCap },
};

export default function Finish() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useProfile();
  const firstName = profile.fullName.trim().split(" ")[0];

  function enterApp() {
    updateProfile({ onboardingComplete: true });
    navigate("/app", { replace: true });
  }

  return (
    <>
      <div className="onb-body onb-finish">
        <div className="welcome-mark"><LogoMark size={80} title="" /></div>
        <h1>Welcome{firstName ? `, ${firstName}` : ""}.</h1>
        <p className="quote">Your responsibilities matter. But so do you.</p>

        <div className="card finish-list">
          <ul className="list">
            {profile.experiences.map((id) => {
              const { title, icon: Icon } = labels[id];
              return (
                <li key={id} className="list-item">
                  <span className="tile-icon" style={{ width: 36, height: 36 }}><Icon size={18} /></span>
                  <span style={{ flex: 1 }}>{title}</span>
                  <CheckCircle size={20} className="text-success" />
                </li>
              );
            })}
            {profile.householdChoice === "create" && profile.household.name && (
              <li className="list-item">
                <span className="tile-icon" style={{ width: 36, height: 36 }}><House size={18} /></span>
                <span style={{ flex: 1 }}>Household: {profile.household.name}</span>
                <CheckCircle size={20} className="text-success" />
              </li>
            )}
            {profile.children.length > 0 && (
              <li className="list-item">
                <span className="tile-icon" style={{ width: 36, height: 36 }}><GraduationCap size={18} /></span>
                <span style={{ flex: 1 }}>
                  {profile.children.length} child profile{profile.children.length > 1 ? "s" : ""}
                </span>
                <CheckCircle size={20} className="text-success" />
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="onb-actions">
        <button type="button" className="btn btn-primary" onClick={enterApp}>Go to my dashboard</button>
      </div>
    </>
  );
}
