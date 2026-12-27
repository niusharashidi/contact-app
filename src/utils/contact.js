export const EMPTY_CONTACT = {
  firstName: "",
  lastName: "",
  email: "",
  job: "",
  phone: "",
};

export const getFullName = (c) => `${c.firstName} ${c.lastName}`.trim();

// فقط فیلدهای قابل ویرایش در فرم (بدون id)
export const toFormValues = ({ firstName, lastName, email, job, phone }) => ({
  firstName,
  lastName,
  email,
  job,
  phone,
});
