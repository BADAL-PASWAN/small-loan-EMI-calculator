export default function FormField({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  hint,
  prefix,
  suffix,
  trailing,
}) {
  const messageId = `${id}-message`;
  const message = error || hint;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={error ? "input-group input-group--invalid" : "input-group"}>
        {prefix && <span className="input-affix input-affix--start">{prefix}</span>}
        <input
          id={id}
          name={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? messageId : undefined}
        />
        {suffix && <span className="input-affix input-affix--end">{suffix}</span>}
        {trailing}
      </div>
      {message && (
        <p
          id={messageId}
          className={error ? "field-message field-message--error" : "field-message"}
          role={error ? "alert" : undefined}
        >
          {message}
        </p>
      )}
    </div>
  );
}
