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
  const selectLabel = selectMode ? "لغو انتخاب" : "انتخاب گروهی";
  return (
    <div className={styles.toolbar}>
      <label htmlFor="search" className="sr-only">
        جستجو در مخاطبین
      </label>
      <Input
        className={styles.search}
        id="search"
        type="search"
        autoComplete="off"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="🔍 جستجوی نام، نام خانوادگی یا ایمیل..."
      />
      <div className={styles.actions}>
        <Button
          variant="icon"
          key={selectMode ? "cancel" : "select"}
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
            🗑️ حذف ({selectedCount})
          </Button>
        ) : (
          <Button
            variant="fab"
            aria-label="افزودن مخاطب"
            title="افزودن مخاطب"
            onClick={onAdd}
          >
            ➕
          </Button>
        )}
      </div>
    </div>
  );
}
