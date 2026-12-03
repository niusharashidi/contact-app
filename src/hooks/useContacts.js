import { useEffect, useState } from "react";

const SEED = [
  { id: 1, name: "سینا", email: "sina.gh@gmail.com", job: "", phone: "" },
  { id: 2, name: "محمد", email: "mohammad.1388@gmail.com", job: "", phone: "" },
  {
    id: 3,
    name: "سهراب",
    email: "solhrab.rezabakhsh@gmail.com",
    job: "",
    phone: "",
  },
  {
    id: 4,
    name: "پژمان جمشیدی",
    email: "alcatraz98@gmail.com",
    job: "",
    phone: "",
  },
];

function load() {
  try {
    return JSON.parse(localStorage.getItem("contacts")) || SEED;
  } catch {
    return SEED;
  }
}

export default function useContacts() {
  const [contacts, setContacts] = useState(load);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (values) =>
    setContacts((cs) => [...cs, { ...values, id: Date.now() }]);
  const updateContact = (id, values) =>
    setContacts((cs) => cs.map((c) => (c.id === id ? { ...c, ...values } : c)));
  const removeContacts = (ids) =>
    setContacts((cs) => cs.filter((c) => !ids.includes(c.id)));

  return { contacts, addContact, updateContact, removeContacts };
}
