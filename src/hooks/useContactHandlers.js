import { useContactsActions } from "../context/useContacts";

const SERVER_ERROR = "خطا در ارتباط با سرور. دوباره تلاش کنید.";

// زنجیرهٔ «مدال تأیید ← عملیات روی API ← پیام موفقیت یا خطا» برای افزودن، ویرایش و حذف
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
        ? "شما درحال تغییر اطلاعات این مخاطب هستید."
        : "شما در حال افزودن مخاطب جدید هستید.",
      confirmLabel: isEdit ? "اعمال تغییرات" : "افزودن",
      onConfirm: () =>
        run(
          async () => {
            if (isEdit) await updateContact(editing.id, values);
            else await addContact(values);
            onSaved();
          },
          isEdit ? "تغییرات با موفقیت اعمال شد." : "مخاطب با موفقیت افزوده شد.",
        ),
    });
  };

  const remove = (id, done) =>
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

  const removeMany = (ids, done) =>
    ask({
      text: `شما در حال حذف ${ids.length} مخاطب هستید!`,
      confirmLabel: "حذف",
      danger: true,
      onConfirm: () =>
        run(
          async () => {
            try {
              await removeContacts(ids);
            } finally {
              done();
            } // حتی با خطا از حالت انتخاب خارج می‌شویم
          },
          "مخاطبین انتخاب‌شده حذف شدند.",
          "حذف همهٔ مخاطبین ممکن نشد؛ لیست از سرور به‌روزرسانی شد.",
        ),
    });

  return { save, remove, removeMany };
}
