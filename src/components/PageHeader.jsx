import Button from "./ui/Button";
import styles from "./PageHeader.module.css";

export default function PageHeader({ title, count, onBack }) {
  return (
    <header className={styles.header}>
      {onBack && (
        <Button
          variant="icon"
          onClick={onBack}
          aria-label="بازگشت به لیست"
          title="بازگشت به لیست"
        >
          📒
        </Button>
      )}
      <h1 className={styles.title}>{title}</h1>
      {count !== undefined && (
        <span className={styles.count}>{count} مخاطب</span>
      )}
    </header>
  );
}
