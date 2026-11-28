import { useEffect, useState } from "react";
import { useProfile } from "../../context/ProfileContext";
import { getRole } from "../../config/roles";
import Logo from "../../components/ui/Logo";
import AuthLayout from "../../components/layout/AuthLayout";
import ChooseExperience from "./ChooseExperience";
import PersonalSetup from "./PersonalSetup";
import HouseholdSetup from "./HouseholdSetup";
import ChildSetup from "./ChildSetup";
import Finish from "./Finish";
import "../../styles/onboarding.css";

// Controls which onboarding step is showing.
// The child step only appears if the user picked PAUSE BUDDY
// and their role is allowed to set up children (caregivers).
export default function Onboarding() {
  const { profile } = useProfile();
  const [stepIndex, setStepIndex] = useState(0);
  const role = getRole(profile.role);
  const canAddChildren = role ? role.canAddChildren : true;

  // Start at the top of the page (sign-up leaves you scrolled down)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const steps = [
    { id: "experience", label: "Your experience", component: ChooseExperience },
    { id: "personal", label: "About your day", component: PersonalSetup, skippable: true },
    { id: "household", label: "Your household", component: HouseholdSetup, skippable: true },
    ...(canAddChildren && profile.experiences.includes("buddy")
      ? [{ id: "child", label: "Child profile", component: ChildSetup, skippable: true }]
      : []),
    { id: "done", label: "All set", component: Finish },
  ];

  const index = Math.min(stepIndex, steps.length - 1);
  const step = steps[index];
  const Step = step.component;

  const next = () => {
    setStepIndex(Math.min(index + 1, steps.length - 1));
    window.scrollTo(0, 0);
  };
  const back = () => {
    setStepIndex(Math.max(index - 1, 0));
    window.scrollTo(0, 0);
  };

  const progress = ((index + 1) / steps.length) * 100;

  // The step list shown in the purple panel on laptops
  const stepList = (
    <ol className="onb-steps">
      {steps.map((s, i) => (
        <li key={s.id} className={i < index ? "done" : i === index ? "current" : ""} aria-current={i === index ? "step" : undefined}>
          <span className="num">{i + 1}</span> {s.label}
        </li>
      ))}
    </ol>
  );

  const aside = {
    eyebrow: role ? `Setting up as ${role.short.toLowerCase()}` : "Setting up PAUSE",
    title: "Let's make PAUSE yours.",
    text: "A few quick questions. Anything marked optional can be skipped and changed later.",
  };

  return (
    <AuthLayout aside={aside} extra={stepList} hideBandOnPhone wide>
      <div className="onb">
        <div className="onb-top">
          <Logo size={28} className="onb-logo" />
          <span className="small muted onb-count">Step {index + 1} of {steps.length}</span>
          {step.skippable && (
            <button type="button" className="btn btn-ghost" style={{ minHeight: 40, marginLeft: "auto" }} onClick={next}>
              Skip
            </button>
          )}
        </div>
        <div
          className="onb-progress"
          role="progressbar"
          aria-label="Setup progress"
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={steps.length}
        >
          <span style={{ width: `${progress}%` }} />
        </div>

        <Step next={next} back={index > 0 ? back : undefined} />
      </div>
    </AuthLayout>
  );
}
