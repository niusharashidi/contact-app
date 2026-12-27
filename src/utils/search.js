import { getFullName } from "./contact";

// یکسان‌سازی حروف فارسی و عربی (ی/ي، ک/ك) و حذف نیم‌فاصله
const normalize = (s = "") =>
  s
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u200c\u064B-\u065F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// همهٔ کلمه‌های جستجو باید در نام، نام خانوادگی یا ایمیل وجود داشته باشند.
export function matchesQuery(contact, query) {
  const tokens = normalize(query).split(" ").filter(Boolean);
  if (!tokens.length) return true;
  const haystack = normalize(`${getFullName(contact)} ${contact.email}`);
  return tokens.every((t) => haystack.includes(t));
}
