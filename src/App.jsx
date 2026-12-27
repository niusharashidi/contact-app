import { useState } from "react";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import Modal from "./components/Modal";
import Toast from "./components/Toast";
import StatusScreen from "./components/StatusScreen";
import { ContactsProvider } from "./context/ContactsContext";
import { useContactsActions, useContactsState } from "./context/useContacts";
import useToast from "./hooks/useToast";
import useConfirm from "./hooks/useConfirm";
import useContactHandlers from "./hooks/useContactHandlers";
import { toFormValues } from "./utils/contact";

// App فقط هماهنگ‌کننده است: انتخاب صفحه (لیست یا فرم) و اتصال بخش‌های اصلی.
function AppContent() {
  const { items: contacts, status } = useContactsState();
  const { loadContacts } = useContactsActions();
  const { message, notify, dismiss } = useToast();
  const { modalProps, ask, close } = useConfirm();
  const [editing, setEditing] = useState(undefined); // undefined: لیست | null: فرم افزودن | object: فرم ویرایش

  const showList = () => setEditing(undefined);
  const { save, remove, removeMany } = useContactHandlers({
    ask,
    notify,
    editing,
    onSaved: showList,
  });

  if (status !== "ready")
    return <StatusScreen status={status} onRetry={loadContacts} />;

  return (
    <>
      {editing === undefined ? (
        <ContactList
          contacts={contacts}
          onAdd={() => setEditing(null)}
          onEdit={setEditing}
          onDelete={remove}
          onDeleteMany={removeMany}
        />
      ) : (
        <ContactForm
          key={editing?.id ?? "new"}
          initial={editing ? toFormValues(editing) : undefined}
          contacts={contacts}
          editingId={editing?.id}
          onSubmit={save}
          onBack={showList}
        />
      )}
      {modalProps && <Modal {...modalProps} onCancel={close} />}
      <Toast message={message} onClose={dismiss} />
    </>
  );
}

export default function App() {
  return (
    <ContactsProvider>
      <div dir="rtl">
        <AppContent />
      </div>
    </ContactsProvider>
  );
}
