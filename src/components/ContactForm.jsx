import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import PageHeader from "./PageHeader";
import FormField from "./FormField";
import Button from "./ui/Button";
import { EMPTY_CONTACT } from "../utils/contact";
import { createContactSchema } from "../utils/contactSchema";
import styles from "./ContactForm.module.css";

const FIELDS = [
  { name: "firstName", label: "👤 نام" },
  { name: "lastName", label: "👥 نام خانوادگی" },
  { name: "email", label: "✉️ ایمیل", type: "email" },
  { name: "job", label: "💼 شغل" },
  { name: "phone", label: "📱 تلفن همراه", type: "tel" },
];

export default function ContactForm({
  initial = EMPTY_CONTACT,
  contacts,
  editingId,
  onSubmit,
  onBack,
}) {
  const schema = useMemo(
    () => createContactSchema(contacts, editingId),
    [contacts, editingId],
  );
  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: initial,
    mode: "onTouched",
  });
  const {
    handleSubmit,
    formState: { isValid, isDirty },
  } = methods;

  return (
    <div className={styles.page}>
      <PageHeader
        title={editingId ? "✏️ ویرایش مخاطب" : "➕ افزودن مخاطب"}
        onBack={onBack}
      />
      <FormProvider {...methods}>
        <form
          className={styles.form}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {FIELDS.map((field) => (
            <FormField key={field.name} {...field} />
          ))}
          <Button type="submit" variant="brand" disabled={!isValid || !isDirty}>
            {editingId ? "💾 اعمال تغییرات" : "✅ افزودن"}
          </Button>
        </form>
      </FormProvider>
    </div>
  );
}
