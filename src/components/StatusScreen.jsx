import Button from "./ui/Button";
import styles from "./StatusScreen.module.css";

// صفحهٔ بارگذاری اولیه یا خطای دریافت اطلاعات
export default function StatusScreen({ status, onRetry }) {
  if (status === "error") {
    return (
      <div className={styles.status}>
        <span className={styles.icon}>😕</span>
        <p>دریافت اطلاعات از سرور ممکن نشد. آیا json-server روشن است؟</p>
        <Button onClick={onRetry}>🔄 تلاش مجدد</Button>
      </div>
    );
  }
  return (
    <div className={styles.status}>
      <span className={styles.icon}>⏳</span>
      <p>در حال بارگذاری...</p>
    </div>
  );
}
