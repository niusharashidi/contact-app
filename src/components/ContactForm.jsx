import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import FormField from "./FormField";
import { EMPTY_CONTACT, createContactSchema } from "../utils/contactSchema";

const FIELDS = [
  { name: "name", label: "نام و نام خانوادگی:" },
  { name: "email", label: "ایمیل:", type: "email" },
  { name: "job", label: "شغل:" },
  { name: "phone", label: "تلفن همراه:", type: "tel" },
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
    <div className="page">
      <button className="icon-btn" onClick={onBack} title="لیست مخاطبین">
        📒
      </button>
      <FormProvider {...methods}>
        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {FIELDS.map((field) => (
            <FormField key={field.name} {...field} />
          ))}
          <button className="btn success big" disabled={!isValid || !isDirty}>
            {editingId ? "اعمال تغییرات" : "افزودن"}
          </button>
        </form>
      </FormProvider>
    </div>
  );
}
