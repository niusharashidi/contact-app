// Drop-in replacement for src/api/contactsApi.js (same async interface) -> data lives in localStorage.
const KEY = "contacts";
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

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || SEED;
  } catch {
    return SEED;
  }
};
const write = (items) => localStorage.setItem(KEY, JSON.stringify(items));

export const getContacts = async () => read();

export const createContact = async (data) => {
  const contact = { ...data, id: Date.now() };
  write([...read(), contact]);
  return contact;
};

export const updateContact = async (id, data) => {
  const items = read();
  const updated = { ...items.find((c) => c.id === id), ...data };
  write(items.map((c) => (c.id === id ? updated : c)));
  return updated;
};

export const deleteContact = async (id) =>
  write(read().filter((c) => c.id !== id));
