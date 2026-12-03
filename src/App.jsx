import { useState } from "react";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import Modal from "./components/Modal";
import Toast from "./components/Toast";
import useContacts from "./hooks/useContacts";
import useToast from "./hooks/useToast";
import useConfirm from "./hooks/useConfirm";
import "./App.css";

// App only coordinates: which screen is visible, and wiring confirm -> data change -> toast.
export default function App() {
  const { contacts, addContact, updateContact, removeContacts } = useContacts();
  const { message, notify, dismiss } = useToast();
  const { modalProps, ask, close } = useConfirm();
  const [editing, setEditing] = useState(undefined); // undefined = list, null = add form, object = edit form

  const showList = () => setEditing(undefined);

  const handleSave = (values) => {
    const isEdit = Boolean(editing);
    ask({
      text: isEdit ? "شما درحال تغییر اطلاعات این مخاطب هستید." : "شما در حال افزودن مخاطب جدید هستید.",
      confirmLabel: isEdit ? "اعمال تغییرات" : "افزودن",
      onConfirm: () => {
        if (isEdit) updateContact(editing.id, values);
        else addContact(values);
        showList();
        notify(isEdit ? "تغییرات با موفقیت اعمال شد." : "مخاطب با موفقیت افزوده شد.");
      },
    });
  };

  const handleDelete = (id, done) =>
    ask({
      text: "شما در حال حذف یکی از مخاطبینتان هستید!",
      confirmLabel: "حذف",
      danger: true,
      onConfirm: () => { removeContacts([id]); done(); notify("مخاطب حذف شد."); },
    });

  const handleDeleteMany = (ids, done) =>
    ask({
      text: `شما در حال حذف ${ids.length} مخاطب هستید!`,
      confirmLabel: "حذف",
      danger: true,
      onConfirm: () => { removeContacts(ids); done(); notify("مخاطبین انتخاب‌شده حذف شدند."); },
    });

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
          initial={editing ? { name: editing.name, email: editing.email, job: editing.job, phone: editing.phone } : undefined}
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