import { useMemo, useState } from "react";
import Toolbar from "./Toolbar";
import ContactItem from "./ContactItem";

// Owns UI-only state: search query, selection mode, selected ids, opened row.
export default function ContactList({
  contacts,
  onAdd,
  onEdit,
  onDelete,
  onDeleteMany,
}) {
  const [query, setQuery] = useState("");
  const [openRow, setOpenRow] = useState(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q),
    );
  }, [contacts, query]);

  const exitSelectMode = () => {
    setSelectMode(false);
    setSelected([]);
  };
  const toggleSelected = (id) =>
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id],
    );

  return (
    <div className="page">
      <Toolbar
        query={query}
        onQueryChange={setQuery}
        selectMode={selectMode}
        onToggleSelect={() =>
          selectMode ? exitSelectMode() : setSelectMode(true)
        }
        selectedCount={selected.length}
        onDeleteSelected={() => onDeleteMany(selected, exitSelectMode)}
        onAdd={onAdd}
      />
      <ul className="list">
        {filtered.length === 0 && <li className="empty">مخاطبی یافت نشد.</li>}
        {filtered.map((c) => (
          <ContactItem
            key={c.id}
            contact={c}
            selectMode={selectMode}
            selected={selected.includes(c.id)}
            rowOpen={openRow === c.id}
            onSelect={() => toggleSelected(c.id)}
            onOpen={() => setOpenRow(c.id)}
            onEdit={() => onEdit(c)}
            onDelete={() => onDelete(c.id, () => setOpenRow(null))}
          />
        ))}
      </ul>
    </div>
  );
}
