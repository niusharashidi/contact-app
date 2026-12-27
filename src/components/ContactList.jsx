import { useMemo, useState } from "react";
import Hero from "./Hero";
import Toolbar from "./Toolbar";
import ContactItem from "./ContactItem";
import { matchesQuery } from "../utils/search";
import styles from "./ContactList.module.css";

export default function ContactList({
  contacts,
  onAdd,
  onEdit,
  onDelete,
  onDeleteMany,
}) {
  const [query, setQuery] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);

  const filtered = useMemo(
    () => contacts.filter((c) => matchesQuery(c, query)),
    [contacts, query],
  );
  const noun = contacts.length === 1 ? "contact" : "contacts";
  const countLabel =
    filtered.length === contacts.length
      ? `${contacts.length} ${noun}`
      : `${filtered.length} of ${contacts.length} ${noun}`;

  const exitSelectMode = () => {
    setSelectMode(false);
    setSelected([]);
  };
  const toggleSelectMode = () => {
    setOpenMenuId(null);
    if (selectMode) exitSelectMode();
    else setSelectMode(true);
  };
  const toggleSelected = (id) =>
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id],
    );

  return (
    <div className={styles.page}>
      <Hero />
      <Toolbar
        query={query}
        onQueryChange={setQuery}
        selectMode={selectMode}
        onToggleSelect={toggleSelectMode}
        selectedCount={selected.length}
        onDeleteSelected={() => onDeleteMany(selected, exitSelectMode)}
        onAdd={onAdd}
      />
      <p className={styles.count}>{countLabel}</p>
      <ul className={styles.list}>
        {filtered.length === 0 && (
          <li className={styles.empty}>
            🔍
            <br />
            No contacts found.
          </li>
        )}
        {filtered.map((c) => (
          <ContactItem
            key={c.id}
            contact={c}
            selectMode={selectMode}
            selected={selected.includes(c.id)}
            menuOpen={openMenuId === c.id}
            onSelect={() => toggleSelected(c.id)}
            onToggleMenu={() =>
              setOpenMenuId(openMenuId === c.id ? null : c.id)
            }
            onEdit={() => onEdit(c)}
            onDelete={() => onDelete(c.id, () => setOpenMenuId(null))}
          />
        ))}
      </ul>
    </div>
  );
}
