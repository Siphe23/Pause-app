import { Mic, MessageCircle } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import ChipGroup from "../../components/ui/ChipGroup";
import StepActions from "./StepActions";

const languages = ["English", "isiXhosa", "isiZulu", "Afrikaans", "Sesotho", "Setswana"];
const goalIdeas = ["Finish my studies", "Find a job", "Grow my business", "Learn a new skill", "Rest more", "Exercise", "Read more", "Save money"];
const busyOptions = ["Early morning", "Morning", "Afternoon", "Evening", "Night"];
const responsibilityOptions = ["Cooking", "Cleaning", "Laundry", "Groceries", "School runs", "Homework help", "Childcare", "Caring for an elder", "Bills & admin", "Appointments"];

const reminderOptions = [
  { key: "morning", title: "Morning plan", text: "Choose what to start with today" },
  { key: "midday", title: "Break check-in", text: "A gentle nudge to rest" },
  { key: "evening", title: "Evening reflection", text: "Celebrate what you did today" },
];

export default function PersonalSetup({ next, back }) {
  const { profile, updateProfile } = useProfile();

  function setReminder(key, on) {
    updateProfile({ reminders: { ...profile.reminders, [key]: on } });
  }

  return (
    <>
      <div className="onb-body">
        <h1>Make PAUSE yours</h1>
        <p className="onb-lead">Every question here is optional. Answer what feels useful and skip the rest.</p>

        <ChipGroup
          label="Preferred language"
          options={languages}
          value={profile.language}
          onChange={(language) => updateProfile({ language })}
          multiple={false}
        />

        <fieldset className="chip-group">
          <legend>How do you like to talk to PAUSE?</legend>
          <div className="segmented" style={{ gridTemplateColumns: "1fr 1fr", marginBottom: 0 }}>
            <button type="button" aria-pressed={profile.interaction === "voice"} onClick={() => updateProfile({ interaction: "voice" })}>
              <Mic size={22} /> Voice
            </button>
            <button type="button" aria-pressed={profile.interaction === "text"} onClick={() => updateProfile({ interaction: "text" })}>
              <MessageCircle size={22} /> Text
            </button>
          </div>
          <p className="small muted" style={{ marginTop: 8 }}>
            You can switch any time. The microphone only turns on when you tap it.
          </p>
        </fieldset>

        <ChipGroup
          label="Personal goals"
          options={goalIdeas}
          value={profile.goals}
          onChange={(goals) => updateProfile({ goals })}
        />
        <div className="field" style={{ marginTop: -10 }}>
          <label htmlFor="customGoal" className="visually-hidden">Another goal</label>
          <input
            id="customGoal"
            className="input"
            placeholder="Another goal (optional)"
            maxLength={80}
            value={profile.customGoal}
            onChange={(e) => updateProfile({ customGoal: e.target.value })}
          />
        </div>

        <fieldset className="chip-group">
          <legend>Your typical day</legend>
          <div className="time-row">
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="dayStart" className="small">I usually start at</label>
              <input id="dayStart" type="time" className="input" value={profile.dayStart} onChange={(e) => updateProfile({ dayStart: e.target.value })} />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="dayEnd" className="small">and wind down at</label>
              <input id="dayEnd" type="time" className="input" value={profile.dayEnd} onChange={(e) => updateProfile({ dayEnd: e.target.value })} />
            </div>
          </div>
        </fieldset>

        <ChipGroup
          label="When are you busiest?"
          options={busyOptions}
          value={profile.busyTimes}
          onChange={(busyTimes) => updateProfile({ busyTimes })}
        />

        <fieldset className="chip-group">
          <legend>Reminders</legend>
          <div className="card" style={{ padding: "2px 16px" }}>
            {reminderOptions.map(({ key, title, text }) => (
              <div key={key} className="toggle-row">
                <label htmlFor={`rem-${key}`}>{title}<small>{text}</small></label>
                <span className="switch">
                  <input id={`rem-${key}`} type="checkbox" checked={profile.reminders[key]} onChange={(e) => setReminder(key, e.target.checked)} />
                  <span />
                </span>
              </div>
            ))}
          </div>
        </fieldset>

        <ChipGroup
          label="What do you usually take care of at home?"
          options={responsibilityOptions}
          value={profile.responsibilities}
          onChange={(responsibilities) => updateProfile({ responsibilities })}
        />
      </div>

      <StepActions onBack={back} onNext={next} />
    </>
  );
}
