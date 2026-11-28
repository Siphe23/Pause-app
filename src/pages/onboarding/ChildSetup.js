import { useState } from "react";
import { GraduationCap, Trash2, Plus, ShieldCheck } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import ChipGroup from "../../components/ui/ChipGroup";
import StepActions from "./StepActions";

const ageGroups = ["Ages 5–8", "Ages 9–12"];
const languages = ["English", "isiXhosa", "isiZulu"];
const activities = ["Homework help", "Reading & spelling", "Maths practice", "Science", "Stories", "Quizzes & games"];

const emptyChild = {
  nickname: "",
  ageGroup: "",
  language: "English",
  activities: ["Homework help", "Reading & spelling", "Maths practice"],
  permissions: { voice: true, stories: true, dailyMinutes: 30 },
  consent: false,
};

export default function ChildSetup({ next, back }) {
  const { profile, updateProfile } = useProfile();
  const [child, setChild] = useState(emptyChild);
  const [showForm, setShowForm] = useState(profile.children.length === 0);
  const [error, setError] = useState("");

  const setPerm = (changes) => setChild({ ...child, permissions: { ...child.permissions, ...changes } });

  function addChild() {
    // Only collect what Buddy needs. No real names, birthdays, schools or photos.
    if (child.nickname.trim().length < 1) return setError("Please add a nickname.");
    if (!child.ageGroup) return setError("Please choose an age group.");
    if (!child.consent) return setError("Please confirm you are this child's caregiver and give consent.");
    setError("");
    updateProfile({
      children: [...profile.children, { ...child, nickname: child.nickname.trim(), id: Date.now().toString() }],
    });
    setChild(emptyChild);
    setShowForm(false);
  }

  function removeChild(id) {
    updateProfile({ children: profile.children.filter((c) => c.id !== id) });
  }

  return (
    <>
      <div className="onb-body">
        <h1>Set up PAUSE BUDDY</h1>
        <p className="onb-lead">
          Only a parent, guardian or authorised caregiver should create a child profile. We only ask for what Buddy needs.
        </p>

        {profile.children.map((c) => (
          <div key={c.id} className="child-summary">
            <span className="tile-icon"><GraduationCap size={20} /></span>
            <span><strong>{c.nickname}</strong><br /><span className="small muted">{c.ageGroup} · {c.language}</span></span>
            <button type="button" className="icon-btn" aria-label={`Remove ${c.nickname}`} onClick={() => removeChild(c.id)}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        {showForm ? (
          <div className="card" style={{ marginTop: 8 }}>
            <div className="field">
              <label htmlFor="nickname">Child's nickname</label>
              <input
                id="nickname"
                className="input"
                placeholder="e.g. Lulu"
                maxLength={20}
                value={child.nickname}
                onChange={(e) => setChild({ ...child, nickname: e.target.value })}
              />
              <span className="small muted">A nickname is enough — please don't use their full name.</span>
            </div>

            <ChipGroup label="Age group" options={ageGroups} value={child.ageGroup} onChange={(ageGroup) => setChild({ ...child, ageGroup })} multiple={false} />
            <ChipGroup label="Preferred language" options={languages} value={child.language} onChange={(language) => setChild({ ...child, language })} multiple={false} />
            {child.language !== "English" && (
              <p className="small muted" style={{ marginTop: -14, marginBottom: 20 }}>
                Text works in {child.language}. Voice depends on the speech provider and may fall back to text.
              </p>
            )}
            <ChipGroup label="Activities Buddy can do" options={activities} value={child.activities} onChange={(a) => setChild({ ...child, activities: a })} />

            <fieldset className="chip-group">
              <legend>Caregiver permissions</legend>
              <div className="toggle-row">
                <label htmlFor="p-voice">Allow voice chat<small>Microphone only works when your child taps it</small></label>
                <span className="switch"><input id="p-voice" type="checkbox" checked={child.permissions.voice} onChange={(e) => setPerm({ voice: e.target.checked })} /><span /></span>
              </div>
              <div className="toggle-row">
                <label htmlFor="p-stories">Allow educational stories</label>
                <span className="switch"><input id="p-stories" type="checkbox" checked={child.permissions.stories} onChange={(e) => setPerm({ stories: e.target.checked })} /><span /></span>
              </div>
              <div className="toggle-row">
                <label htmlFor="p-help">"I need an adult" alerts<small>Always on — sends an alert to you</small></label>
                <span className="switch"><input id="p-help" type="checkbox" checked disabled /><span /></span>
              </div>
              <div className="toggle-row">
                <label htmlFor="p-minutes">Daily time limit</label>
                <select
                  id="p-minutes"
                  className="input"
                  style={{ width: "auto", minHeight: 42 }}
                  value={child.permissions.dailyMinutes}
                  onChange={(e) => setPerm({ dailyMinutes: Number(e.target.value) })}
                >
                  {[15, 30, 45, 60, 90].map((m) => <option key={m} value={m}>{m} min</option>)}
                </select>
              </div>
            </fieldset>

            <label className="checkbox-row">
              <input type="checkbox" checked={child.consent} onChange={(e) => setChild({ ...child, consent: e.target.checked })} />
              <span>
                <ShieldCheck size={16} style={{ verticalAlign: "-3px" }} /> I am this child's parent, guardian or authorised caregiver,
                and I consent to them using PAUSE BUDDY. I can view their activity and change these settings at any time.
              </span>
            </label>

            {error && <div className="alert alert-error" role="alert">{error}</div>}

            <button type="button" className="btn btn-primary btn-block" onClick={addChild}>Save child profile</button>
          </div>
        ) : (
          <button type="button" className="btn btn-secondary btn-block" onClick={() => setShowForm(true)}>
            <Plus size={18} /> Add another child
          </button>
        )}
      </div>

      <StepActions
        onBack={back}
        onNext={next}
        nextLabel={profile.children.length ? "Continue" : "Skip for now"}
      />
    </>
  );
}
