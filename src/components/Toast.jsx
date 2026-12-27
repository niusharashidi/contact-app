import styles from "./Toast.module.css";

export default function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className={styles.toast} role="status">
      <span>ℹ️ {message}</span>
      <button className={styles.close} onClick={onClose} aria-label="Close">
        ❌
      </button>
    </div>
  );
}
