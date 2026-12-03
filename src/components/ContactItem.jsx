export default function ContactItem({
  contact,
  selectMode,
  selected,
  rowOpen,
  onSelect,
  onOpen,
  onEdit,
  onDelete,
}) {
  return (
    <li className={selected ? "item selected" : "item"}>
      <span className="name">{contact.name}</span>
      <span className="email">{contact.email}</span>
      <span className="actions">
        {selectMode ? (
          <input type="checkbox" checked={selected} onChange={onSelect} />
        ) : rowOpen ? (
          <>
            <button className="btn warn" onClick={onEdit}>
              ویرایش
            </button>
            <button className="btn danger" onClick={onDelete}>
              حذف
            </button>
          </>
        ) : (
          <button className="dots" onClick={onOpen}>
            •••
          </button>
        )}
      </span>
    </li>
  );
}
