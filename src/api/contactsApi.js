// ارتباط با json-server؛ همهٔ توابع Promise برمی‌گردانند.
const BASE_URL = "http://localhost:3001/contacts";

async function request(url = BASE_URL, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

export const getContacts = () => request();
export const createContact = (data) =>
  request(BASE_URL, { method: "POST", body: JSON.stringify(data) });
export const updateContact = (id, data) =>
  request(`${BASE_URL}/${id}`, { method: "PATCH", body: JSON.stringify(data) });
export const deleteContact = (id) =>
  request(`${BASE_URL}/${id}`, { method: "DELETE" });
