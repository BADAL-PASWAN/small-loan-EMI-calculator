const UNITS = [
  { value: "years", label: "Years" },
  { value: "months", label: "Months" },
];

export default function UnitToggle({ value, onChange }) {
  return (
    <div className="unit-toggle" role="group" aria-label="Tenure unit">
      {UNITS.map((unit) => (
        <button
          key={unit.value}
          type="button"
          className="unit-toggle__option"
          aria-pressed={value === unit.value}
          onClick={() => onChange(unit.value)}
        >
          {unit.label}
        </button>
      ))}
    </div>
  );
}
