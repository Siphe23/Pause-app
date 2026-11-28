import { Check } from "lucide-react";

// A row of tappable options.
// multiple = true  -> value is a list, many can be picked
// multiple = false -> value is one string, only one can be picked
export default function ChipGroup({ label, options, value, onChange, multiple = true }) {
  const isSelected = (option) => (multiple ? value.includes(option) : value === option);

  function toggle(option) {
    if (!multiple) return onChange(option);
    onChange(isSelected(option) ? value.filter((v) => v !== option) : [...value, option]);
  }

  return (
    <fieldset className="chip-group">
      {label && <legend>{label}</legend>}
      <div className="chip-options">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className="choice-chip"
            aria-pressed={isSelected(option)}
            onClick={() => toggle(option)}
          >
            {isSelected(option) && <Check size={16} aria-hidden="true" />}
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
