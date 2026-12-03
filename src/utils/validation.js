const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^09\d{9}$/;

export const EMPTY_CONTACT = { name: "", email: "", job: "", phone: "" };

export function validateContact(values, contacts, editingId) {
  const errors = {};
  if (values.name.trim().length < 3) errors.name = "نام باید حداقل ۳ حرف باشد.";
  if (!EMAIL_RE.test(values.email)) errors.email = "ایمیل معتبر نیست.";
  else if (
    contacts.some(
      (c) =>
        c.email.toLowerCase() === values.email.toLowerCase() &&
        c.id !== editingId,
    )
  )
    errors.email = "این ایمیل قبلاً ثبت شده است.";
  if (values.phone && !PHONE_RE.test(values.phone))
    errors.phone = "شماره باید مانند 09120123435 باشد.";
  return errors;
}
