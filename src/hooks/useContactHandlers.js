import { useContactsActions } from "../context/useContacts";

const SERVER_ERROR = "Server error. Please try again.";

export default function useContactHandlers({ ask, notify, editing, onSaved }) {
  const { addContact, updateContact, removeContacts } = useContactsActions();

  const run = async (action, success, error = SERVER_ERROR) => {
    try {
      await action();
      notify(`✅ ${success}`);
    } catch {
      notify(`⚠️ ${error}`);
    }
  };

  const save = (values) => {
    const isEdit = Boolean(editing);
    ask({
      text: isEdit
        ? "You are about to change this contact's information."
        : "You are about to add a new contact.",
      confirmLabel: isEdit ? "Save changes" : "Add contact",
      onConfirm: () =>
        run(
          async () => {
            if (isEdit) await updateContact(editing.id, values);
            else await addContact(values);
            onSaved();
          },
          isEdit
            ? "Changes saved successfully."
            : "Contact added successfully.",
        ),
    });
  };

  const remove = (id, done) =>
    ask({
      text: "You are about to delete a contact!",
      confirmLabel: "Delete",
      danger: true,
      onConfirm: () =>
        run(async () => {
          await removeContacts([id]);
          done();
        }, "Contact deleted."),
    });

  const removeMany = (ids, done) =>
    ask({
      text: `You are about to delete ${ids.length} ${ids.length === 1 ? "contact" : "contacts"}!`,
      confirmLabel: "Delete",
      danger: true,
      onConfirm: () =>
        run(
          async () => {
            try {
              await removeContacts(ids);
            } finally {
              done();
            }
          },
          "Selected contacts deleted.",
          "Some contacts could not be deleted; the list was refreshed from the server.",
        ),
    });

  return { save, remove, removeMany };
}
