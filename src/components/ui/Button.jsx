import { cx } from "../../utils/cx";
import styles from "./Button.module.css";

// variant: primary | danger | soft | ghost | brand | icon | plain | fab
export default function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={cx(styles.btn, styles[variant], className)}
      {...props}
    />
  );
}
