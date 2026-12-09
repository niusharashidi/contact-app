import * as yup from "yup";

export const EMPTY_CONTACT = { name: "", email: "", job: "", phone: "" };

// Built per form instance because the "unique email" rule needs the current contacts.
export function createContactSchema(contacts, editingId) {
  return yup.object({
    name: yup.string().trim().required("نام و نام خانوادگی الزامی است.").min(3, "نام باید حداقل ۳ حرف باشد."),
    email: yup
      .string()
      .trim()
      .required("ایمیل الزامی است.")
      .email("ایمیل معتبر نیست.")
      .test("unique-email", "این ایمیل قبلاً ثبت شده است.", (value) =>
        !contacts.some((c) => c.email.toLowerCase() === value?.toLowerCase() && c.id !== editingId)
      ),
    job: yup.string().trim().max(50, "شغل نباید بیشتر از ۵۰ کاراکتر باشد."),
    phone: yup.string().trim().matches(/^09\d{9}$/, { message: "شماره باید مانند 09120123435 باشد.", excludeEmptyString: true }),
  });
}
