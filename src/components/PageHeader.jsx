import Button from "./ui/Button";
import styles from "./PageHeader.module.css";

export default function PageHeader({ title, onBack }) {
  return (
    <header className={styles.header}>
      {onBack && (
        <Button
          variant="icon"
          onClick={onBack}
          aria-label="Back to list"
          title="Back to list"
        >
          📒
        </Button>
      )}
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
