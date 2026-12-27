import { useFormContext } from "react-hook-form";
import Input from "./ui/Input";
import styles from "./FormField.module.css";

// قابل‌استفادهٔ مجدد: فقط name و label می‌گیرد و register و خطاها را از FormProvider اطراف می‌خواند.
export default function FormField({ name, label, type = "text" }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const error = errors[name]?.message;

  return (
    <div className={styles.row}>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>
      <div className={styles.field}>
        <Input
          id={name}
          type={type}
          invalid={Boolean(error)}
          {...register(name)}
        />
        {error && (
          <small className={styles.error} role="alert">
            {error}
          </small>
        )}
      </div>
    </div>
  );
}
