export default function SegmentedControl({ label, value, options, onChange, help }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      {help ? <span className="field-help">{help}</span> : null}

      <div className="segmented" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={value === option.value ? "segment active" : "segment"}
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
