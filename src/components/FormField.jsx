import { useFormContext } from "react-hook-form";

// Reusable: only needs a field name, it reads register/errors from the surrounding <FormProvider>.
export default function FormField({ name, label, type = "text" }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const error = errors[name]?.message;

  return (
    <div className="row">
      <label htmlFor={name}>{label}</label>
      <div className="field">
        <input
          id={name}
          type={type}
          className={error ? "invalid" : ""}
          aria-invalid={Boolean(error)}
          {...register(name)}
        />
        {error && (
          <small className="error" role="alert">
            {error}
          </small>
        )}
      </div>
    </div>
  );
}
