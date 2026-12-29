import Button from "./ui/Button";
import Icon from "./ui/Icon";
import { cx } from "../utils/cx";
import styles from "./Toast.module.css";

export default function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className={cx(styles.toast)} role="status">
      <span>{message}</span>
      <Button variant="plain" aria-label="Close" onClick={onClose}><Icon name="close" size={18} /></Button>
    </div>
  );
}
