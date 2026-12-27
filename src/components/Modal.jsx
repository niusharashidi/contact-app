import { useEffect } from "react";
import Button from "./ui/Button";
import styles from "./Modal.module.css";

export default function Modal({
  text,
  confirmLabel,
  danger,
  onConfirm,
  onCancel,
}) {
  // بستن با کلید Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className={styles.backdrop} onClick={onCancel}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.icon} aria-hidden="true">
          {danger ? "⚠️" : "📝"}
        </div>
        <p className={styles.text}>{text}</p>
        <p>آیا مطمئن هستید؟</p>
        <div className={styles.actions}>
          <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>
            {confirmLabel}
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            انصراف
          </Button>
        </div>
      </div>
    </div>
  );
}
