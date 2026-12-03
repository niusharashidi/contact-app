import { useState } from "react";
import FormField from "./FormField";
import { EMPTY_CONTACT, validateContact } from "../utils/validation";

const FIELDS = [
  ["name", "نام و نام خانوادگی:", "text"],
  ["email", "ایمیل:", "email"],
  ["job", "شغل:", "text"],
  ["phone", "تلفن همراه:", "tel"],
];

export default function ContactForm({
  initial = EMPTY_CONTACT,
  contacts,
  editingId,
  onSubmit,
  onBack,
}) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});

  const errors = validateContact(values, contacts, editingId);
  const changed = JSON.stringify(values) !== JSON.stringify(initial);
  const canSubmit = Object.keys(errors).length === 0 && changed;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (canSubmit) onSubmit(values);
  };

  return (
    <div className="page">
      <button className="icon-btn" onClick={onBack} title="لیست مخاطبین">
        📒
      </button>
      <form className="form" onSubmit={handleSubmit}>
        {FIELDS.map(([key, label, type]) => (
          <FormField
            key={key}
            id={key}
            label={label}
            type={type}
            value={values[key]}
            error={touched[key] ? errors[key] : null}
            onChange={(e) => setValues({ ...values, [key]: e.target.value })}
            onBlur={() => setTouched({ ...touched, [key]: true })}
          />
        ))}
        <button className="btn success big" disabled={!canSubmit}>
          {editingId ? "اعمال تغییرات" : "افزودن"}
        </button>
      </form>
    </div>
  );
}
