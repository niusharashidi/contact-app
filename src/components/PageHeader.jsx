import Button from "./ui/Button";
import Icon from "./ui/Icon";
import styles from "./PageHeader.module.css";

// هدر ساده برای صفحهٔ فرم (در صفحهٔ لیست از Hero استفاده می‌شود)
export default function PageHeader({ title, onBack }) {
  return (
    <header className={styles.header}>
      {onBack && <Button variant="icon" onClick={onBack} aria-label="Back to list" title="Back to list"><Icon name="back" /></Button>}
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
