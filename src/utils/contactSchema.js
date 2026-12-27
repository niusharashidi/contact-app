import * as yup from "yup";

export function createContactSchema(contacts, editingId) {
  return yup.object({
    firstName: yup
      .string()
      .trim()
      .required("First name is required.")
      .min(2, "First name must be at least 2 characters."),
    lastName: yup
      .string()
      .trim()
      .max(40, "Last name must be at most 40 characters."),
    email: yup
      .string()
      .trim()
      .required("Email is required.")
      .email("Enter a valid email address.")
      .test(
        "unique-email",
        "This email is already in use.",
        (value) =>
          !contacts.some(
            (c) =>
              c.email.toLowerCase() === value?.toLowerCase() &&
              c.id !== editingId,
          ),
      ),
    job: yup.string().trim().max(50, "Job must be at most 50 characters."),
    phone: yup
      .string()
      .trim()
      .matches(/^09\d{9}$/, {
        message: "Use the format 09120123435.",
        excludeEmptyString: true,
      }),
  });
}
