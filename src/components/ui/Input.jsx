import { forwardRef } from "react";
import { cx } from "../../utils/cx";
import styles from "./Input.module.css";

// ورودی مشترک بین جستجو و فرم؛ با ref برای react-hook-form سازگار است.
const Input = forwardRef(function Input({ invalid, className, ...props }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cx(styles.input, invalid && styles.invalid, className)}
      {...props}
    />
  );
});

export default Input;
