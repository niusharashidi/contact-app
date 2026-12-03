export default function FormField({
  id,
  label,
  type = "text",
  value,
  error,
  onChange,
  onBlur,
}) {
  return (
    <div className="row">
      <label htmlFor={id}>{label}</label>
      <div className="field">
        <input
          id={id}
          type={type}
          value={value}
          className={error ? "invalid" : ""}
          onChange={onChange}
          onBlur={onBlur}
        />
        {error && <small className="error">{error}</small>}
      </div>
    </div>
  );
}
