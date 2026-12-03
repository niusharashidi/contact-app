export default function Toolbar({
  query,
  onQueryChange,
  selectMode,
  onToggleSelect,
  selectedCount,
  onDeleteSelected,
  onAdd,
}) {
  return (
    <div className="toolbar">
      <label htmlFor="search">جستجو در مخاطبین:</label>
      <input
        id="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="نام یا ایمیل..."
      />
      <button
        className="icon-btn"
        title={selectMode ? "لغو انتخاب" : "انتخاب گروهی"}
        onClick={onToggleSelect}
      >
        {selectMode ? "↩" : "☑"}
      </button>
      {selectMode ? (
        <button
          className="btn danger"
          disabled={!selectedCount}
          onClick={onDeleteSelected}
        >
          حذف ({selectedCount})
        </button>
      ) : (
        <button className="icon-btn" title="افزودن مخاطب" onClick={onAdd}>
          ＋
        </button>
      )}
    </div>
  );
}
