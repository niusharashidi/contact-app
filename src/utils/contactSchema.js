import * as yup from "yup";

// schema برای هر نمونه از فرم ساخته می‌شود، چون قانون یکتا بودن ایمیل به لیست فعلی مخاطبین نیاز دارد.
export function createContactSchema(contacts, editingId) {
  return yup.object({
    firstName: yup
      .string()
      .trim()
      .required("نام الزامی است.")
      .min(2, "نام باید حداقل ۲ حرف باشد."),
    lastName: yup
      .string()
      .trim()
      .max(40, "نام خانوادگی نباید بیشتر از ۴۰ کاراکتر باشد."),
    email: yup
      .string()
      .trim()
      .required("ایمیل الزامی است.")
      .email("ایمیل معتبر نیست.")
      .test(
        "unique-email",
        "این ایمیل قبلاً ثبت شده است.",
        (value) =>
          !contacts.some(
            (c) =>
              c.email.toLowerCase() === value?.toLowerCase() &&
              c.id !== editingId,
          ),
      ),
    job: yup.string().trim().max(50, "شغل نباید بیشتر از ۵۰ کاراکتر باشد."),
    phone: yup
      .string()
      .trim()
      .matches(/^09\d{9}$/, {
        message: "شماره باید مانند 09120123435 باشد.",
        excludeEmptyString: true,
      }),
  });
}
