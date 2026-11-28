import { Heart, House, GraduationCap, Check } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import { getRole } from "../../config/roles";
import StepActions from "./StepActions";

const experiences = [
  {
    id: "her",
    title: "PAUSE HER",
    text: "A warm voice companion for your goals, your day and your rest.",
    icon: Heart,
  },
  {
    id: "home",
    title: "PAUSE HOME",
    text: "Share household tasks, calendars and caregiving fairly.",
    icon: House,
  },
  {
    id: "buddy",
    title: "PAUSE BUDDY",
    text: "A safe learning friend for children aged 5–12, set up by you.",
    icon: GraduationCap,
  },
];

export default function ChooseExperience({ next }) {
  const { profile, updateProfile } = useProfile();
  const chosen = profile.experiences;
  const role = getRole(profile.role);
  // Only caregivers can set up children, so BUDDY is locked for other roles
  const buddyLocked = role ? !role.canAddChildren : false;

  function toggle(id) {
    if (id === "buddy" && buddyLocked) return;
    updateProfile({
      experiences: chosen.includes(id) ? chosen.filter((e) => e !== id) : [...chosen, id],
    });
  }

  return (
    <>
      <div className="onb-body">
        <h1>Choose your experience</h1>
        <p className="onb-lead">
          {role
            ? `We've switched on what usually suits a ${role.short.toLowerCase()}. Change it if you like.`
            : "Pick one or more. You can change this any time in Settings."}
        </p>

        {experiences.map(({ id, title, text, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className="exp-card"
            aria-pressed={chosen.includes(id)}
            disabled={id === "buddy" && buddyLocked}
            onClick={() => toggle(id)}
          >
            <span className="tile-icon"><Icon size={24} /></span>
            <span>
              <strong>{title}</strong>
              <span className="muted small">{text}</span>
              {id === "buddy" && (
                <span className="small" style={{ display: "block", marginTop: 6, color: "var(--primary)" }}>
                  {buddyLocked
                    ? "Set up by the child's caregiver. They can share BUDDY with you later."
                    : "Needs a caregiver-approved child profile"}
                </span>
              )}
            </span>
            <span className="exp-check" aria-hidden="true">
              {chosen.includes(id) && <Check size={16} />}
            </span>
          </button>
        ))}
      </div>

      <StepActions onNext={next} nextDisabled={chosen.length === 0} />
    </>
  );
}
