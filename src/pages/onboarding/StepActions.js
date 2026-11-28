import { ArrowLeft, ArrowRight } from "lucide-react";

// The Back / Continue buttons at the bottom of each onboarding step
export default function StepActions({ onBack, onNext, nextLabel = "Continue", nextDisabled = false }) {
  return (
    <div className="onb-actions">
      {onBack && (
        <button type="button" className="btn btn-secondary" onClick={onBack} aria-label="Back">
          <ArrowLeft size={18} />
        </button>
      )}
      <button type="button" className="btn btn-primary" onClick={onNext} disabled={nextDisabled}>
        {nextLabel} <ArrowRight size={18} />
      </button>
    </div>
  );
}
