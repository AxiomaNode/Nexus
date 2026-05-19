export default function Rating({ label, value, onChange, help }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {help ? <span className="field-help">{help}</span> : null}

      <div className="rating-row">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <button
            type="button"
            key={n}
            className={Number(value) === n ? "rating active" : "rating"}
            onClick={() => onChange(n)}
            aria-pressed={Number(value) === n}
          >
            {n}
          </button>
        ))}
      </div>
    </label>
  );
}
// test push