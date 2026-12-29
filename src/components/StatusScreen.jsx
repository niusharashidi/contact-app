import Button from "./ui/Button";
import styles from "./StatusScreen.module.css";

// صفحهٔ بارگذاری اولیه یا خطای دریافت اطلاعات
export default function StatusScreen({ status, onRetry }) {
  if (status === "error") {
    return (
      <div className={styles.status}>
        <p>Couldn't load contacts from the server. Is json-server running?</p>
        <Button onClick={onRetry}>Try again</Button>
      </div>
    );
  }
  return (
    <div className={styles.status}>
      <p>Loading contacts...</p>
    </div>
  );
}
