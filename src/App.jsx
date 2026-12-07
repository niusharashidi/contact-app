import { useState } from "react";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import Modal from "./components/Modal";
import Toast from "./components/Toast";
import { ContactsProvider } from "./context/contactsContext";
import { useContactsActions, useContactsState } from "./context/useContacts";
import useToast from "./hooks/useToast";
import useConfirm from "./hooks/useConfirm";
import "./App.css";

function AppContent() {
  const { items: contacts, status } = useContactsState();
  const { addContact, updateContact, removeContacts, loadContacts } =
    useContactsActions();
  const { message, notify, dismiss } = useToast();
  const { modalProps, ask, close } = useConfirm();
  const [editing, setEditing] = useState(undefined); // undefined = list, null = add form, object = edit form

  const showList = () => setEditing(undefined);

  // Runs an async action, then shows a success or an error toast.
  const run = async (action, successMessage) => {
    try {
      await action();
      notify(successMessage);
    } catch {
      notify("خطا در ارتباط با سرور. دوباره تلاش کنید.");
    }
  };

  const handleSave = (values) => {
    const isEdit = Boolean(editing);
    ask({
      text: isEdit
        ? "شما درحال تغییر اطلاعات این مخاطب هستید."
        : "شما در حال افزودن مخاطب جدید هستید.",
      confirmLabel: isEdit ? "اعمال تغییرات" : "افزودن",
      onConfirm: () =>
        run(
          async () => {
            if (isEdit) await updateContact(editing.id, values);
            else await addContact(values);
            showList();
          },
          isEdit ? "تغییرات با موفقیت اعمال شد." : "مخاطب با موفقیت افزوده شد.",
        ),
    });
  };

  const handleDelete = (id, done) =>
    ask({
      text: "شما در حال حذف یکی از مخاطبینتان هستید!",
      confirmLabel: "حذف",
      danger: true,
      onConfirm: () =>
        run(async () => {
          await removeContacts([id]);
          done();
        }, "مخاطب حذف شد."),
    });

  const handleDeleteMany = (ids, done) =>
    ask({
      text: `شما در حال حذف ${ids.length} مخاطب هستید!`,
      confirmLabel: "حذف",
      danger: true,
      onConfirm: () =>
        run(async () => {
          await removeContacts(ids);
          done();
        }, "مخاطبین انتخاب‌شده حذف شدند."),
    });

  if (status !== "ready") {
    return (
      <div dir="rtl" className="status">
        {status === "error" ? (
          <>
            <p>دریافت اطلاعات از سرور ممکن نشد. آیا json-server روشن است؟</p>
            <button className="btn success" onClick={loadContacts}>
              تلاش مجدد
            </button>
          </>
        ) : (
          <p>در حال بارگذاری...</p>
        )}
      </div>
    );
  }

  return (
    <div dir="rtl" className="app">
      {editing === undefined ? (
        <ContactList
          contacts={contacts}
          onAdd={() => setEditing(null)}
          onEdit={setEditing}
          onDelete={handleDelete}
          onDeleteMany={handleDeleteMany}
        />
      ) : (
        <ContactForm
          key={editing?.id ?? "new"}
          initial={
            editing
              ? {
                  name: editing.name,
                  email: editing.email,
                  job: editing.job,
                  phone: editing.phone,
                }
              : undefined
          }
          contacts={contacts}
          editingId={editing?.id}
          onSubmit={handleSave}
          onBack={showList}
        />
      )}
      {modalProps && <Modal {...modalProps} onCancel={close} />}
      <Toast message={message} onClose={dismiss} />
    </div>
  );
}

export default function App() {
  return (
    <ContactsProvider>
      <AppContent />
    </ContactsProvider>
  );
}
