import Button from "./ui/Button";
import { cx } from "../utils/cx";
import { getFullName } from "../utils/contact";
import styles from "./ContactItem.module.css";

export default function ContactItem({
  contact,
  selectMode,
  selected,
  menuOpen,
  onSelect,
  onToggleMenu,
  onEdit,
  onDelete,
}) {
  const fullName = getFullName(contact);
  const initial = [...contact.firstName.trim()][0] ?? "👤";

  const handleClick = (e) =>
    selectMode && e.target.tagName !== "INPUT" && onSelect();

  return (
    <li
      className={cx(
        styles.item,
        selected && styles.selected,
        menuOpen && styles.open,
      )}
      onClick={handleClick}
    >
      <span className={styles.avatar} aria-hidden="true">
        {initial}
      </span>
      <div className={styles.info}>
        <span className={styles.name} dir="auto">
          {fullName}
        </span>
        <span className={styles.email}>{contact.email}</span>
      </div>
      <span className={styles.actions}>
        {selectMode ? (
          <input
            className={styles.checkbox}
            type="checkbox"
            aria-label={`Select ${fullName}`}
            checked={selected}
            onChange={onSelect}
          />
        ) : menuOpen ? (
          <>
            <Button variant="soft" className={styles.menuBtn} onClick={onEdit}>
              ✏️ Edit
            </Button>
            <Button
              variant="danger"
              className={styles.menuBtn}
              onClick={onDelete}
            >
              🗑️ Delete
            </Button>
            <Button
              variant="plain"
              aria-label="Close menu"
              onClick={onToggleMenu}
            >
              ✖️
            </Button>
          </>
        ) : (
          <Button variant="plain" aria-label="Options" onClick={onToggleMenu}>
            ⚙️
          </Button>
        )}
      </span>
    </li>
  );
}
