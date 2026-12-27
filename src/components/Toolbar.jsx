import Button from "./ui/Button";
import Input from "./ui/Input";
import styles from "./Toolbar.module.css";

export default function Toolbar({
  query,
  onQueryChange,
  selectMode,
  onToggleSelect,
  selectedCount,
  onDeleteSelected,
  onAdd,
}) {
  const selectLabel = selectMode ? "Cancel selection" : "Select multiple";
  return (
    <div className={styles.toolbar}>
      <label htmlFor="search" className="sr-only">
        Search contacts
      </label>
      <Input
        id="search"
        type="search"
        autoComplete="off"
        className={styles.search}
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="🔍 Search by name or email..."
      />
      <div className={styles.actions}>
        <Button
          key={selectMode ? "cancel" : "select"}
          variant="icon"
          aria-label={selectLabel}
          title={selectLabel}
          onClick={onToggleSelect}
        >
          {selectMode ? "↩️" : "☑️"}
        </Button>
        {selectMode ? (
          <Button
            variant="danger"
            className={styles.delete}
            disabled={!selectedCount}
            onClick={onDeleteSelected}
          >
            🗑️ Delete ({selectedCount})
          </Button>
        ) : (
          <Button
            variant="fab"
            aria-label="Add contact"
            title="Add contact"
            onClick={onAdd}
          >
            <span className={styles.plus} aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
