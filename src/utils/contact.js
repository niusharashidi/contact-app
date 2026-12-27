export const EMPTY_CONTACT = {
  firstName: "",
  lastName: "",
  email: "",
  job: "",
  phone: "",
};

export const getFullName = (c) => `${c.firstName} ${c.lastName}`.trim();

export const toFormValues = ({ firstName, lastName, email, job, phone }) => ({
  firstName,
  lastName,
  email,
  job,
  phone,
});
