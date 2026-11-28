import { HousePlus, KeyRound, Clock } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import ChipGroup from "../../components/ui/ChipGroup";
import StepActions from "./StepActions";

const householdTypes = ["Single parent", "Couple", "Extended family", "Siblings", "Guardian", "Living alone", "Other"];

export default function HouseholdSetup({ next, back }) {
  const { profile, updateProfile } = useProfile();
  const { householdChoice, household } = profile;

  const setHousehold = (changes) => updateProfile({ household: { ...household, ...changes } });

  // Invite codes are 6–10 letters/numbers. Real checking happens on the server in Phase 5.
  const codeValid = /^[A-Za-z0-9]{6,10}$/.test(household.inviteCode.trim());
  const canContinue =
    householdChoice === "later" ||
    (householdChoice === "create" && household.name.trim().length >= 2) ||
    (householdChoice === "join" && codeValid);

  return (
    <>
      <div className="onb-body">
        <h1>Your household</h1>
        <p className="onb-lead">PAUSE works best when the people you live with share the load.</p>

        <div className="segmented" role="group" aria-label="Household option">
          <button type="button" aria-pressed={householdChoice === "create"} onClick={() => updateProfile({ householdChoice: "create" })}>
            <HousePlus size={22} /> Create
          </button>
          <button type="button" aria-pressed={householdChoice === "join"} onClick={() => updateProfile({ householdChoice: "join" })}>
            <KeyRound size={22} /> Join
          </button>
          <button type="button" aria-pressed={householdChoice === "later"} onClick={() => updateProfile({ householdChoice: "later" })}>
            <Clock size={22} /> Later
          </button>
        </div>

        {householdChoice === "create" && (
          <>
            <div className="field">
              <label htmlFor="hhName">Household name</label>
              <input
                id="hhName"
                className="input"
                placeholder="e.g. The Dlamini Home"
                maxLength={50}
                value={household.name}
                onChange={(e) => setHousehold({ name: e.target.value })}
              />
            </div>
            <ChipGroup
              label="What kind of household is it?"
              options={householdTypes}
              value={household.type}
              onChange={(type) => setHousehold({ type })}
              multiple={false}
            />
            <div className="alert alert-info">
              You'll be the household administrator. You can invite members and assign roles after setup.
            </div>
          </>
        )}

        {householdChoice === "join" && (
          <>
            <div className="field">
              <label htmlFor="code">Invitation code</label>
              <input
                id="code"
                className="input"
                placeholder="e.g. PAUSE7K2"
                autoCapitalize="characters"
                maxLength={10}
                value={household.inviteCode}
                onChange={(e) => setHousehold({ inviteCode: e.target.value.toUpperCase() })}
              />
              {household.inviteCode && !codeValid && (
                <span className="field-error">Codes are 6–10 letters and numbers.</span>
              )}
            </div>
            <p className="small muted">Ask your household administrator for the code from their invite.</p>
          </>
        )}

        {householdChoice === "later" && (
          <p className="muted">No problem. You can create or join a household from PAUSE HOME whenever you're ready.</p>
        )}

        <p className="small muted" style={{ marginTop: 24 }}>
          Your household is created securely when accounts are connected (Phases 4–5).
        </p>
      </div>

      <StepActions onBack={back} onNext={next} nextDisabled={!canContinue} />
    </>
  );
}
