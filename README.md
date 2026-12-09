# اپلیکیشن مدیریت مخاطبین (Contact App)

اپلیکیشن مدیریت مخاطبین با **React** و **Vite** که داده‌ها را با **json-server** (به‌عنوان API ساختگی) ذخیره می‌کند. مدیریت state با معماری Flux (‏`useReducer` + Context API) انجام شده و فرم‌ها با **React Hook Form** و **Yup** ساخته شده‌اند.

## ✨ امکانات

- افزودن، ویرایش و حذف مخاطب
- حذف گروهی مخاطبین
- جستجو بر اساس نام و ایمیل
- مدال تأیید برای همهٔ عملیات
- اعتبارسنجی فرم با Yup (نام، ایمیل یکتا، شغل، تلفن همراه)
- پیام موفقیت و خطا (Toast) و صفحهٔ خطا هنگام قطع بودن سرور
- رابط کاربری راست‌به‌چپ، فونت وزیرمتن و طراحی ریسپانسیو

## 🛠 تکنولوژی‌ها

| بخش          | ابزار                             |
| ------------ | --------------------------------- |
| UI           | React, Vite                       |
| مدیریت state | Context API + `useReducer` (Flux) |
| فرم          | React Hook Form                   |
| اعتبارسنجی   | Yup + `@hookform/resolvers`       |
| API ساختگی   | json-server                       |

## 🗂 ساختار پروژه

```
src/
├── api/          # فراخوانی‌های fetch به json-server
├── components/   # ContactList, ContactItem, ContactForm, FormField, Modal, Toast, Toolbar
├── context/      # reducer، Context ها و Provider
├── hooks/        # useToast, useConfirm
├── utils/        # schema اعتبارسنجی Yup
├── App.jsx
└── App.css
db.json           # دیتابیس json-server
```

## 🔄 معماری Flux

```
View → Action → dispatch → Reducer → State جدید → View
```

- `contactsReducer.js`: تابع خالص reducer و انواع action
- `ContactsContext.jsx`: Provider، action creator های async که اول API را صدا می‌زنند و بعد `dispatch` می‌کنند
- `useContacts.js`: هوک‌های `useContactsState` و `useContactsActions`

## 🚀 اجرا

```bash
git clone <repo-url>
cd <project-folder>
npm install
```

برنامه به دو ترمینال جدا نیاز دارد:

```bash
npm run server   # API روی http://localhost:3001
npm run dev      # برنامه روی http://localhost:5173
```

> اگر `json-server` روشن نباشد، برنامه پیام خطا همراه دکمهٔ «تلاش مجدد» نشان می‌دهد.

## 🌿 نسخهٔ localStorage

برنچ `feature/local-storage` همین برنامه است، با این تفاوت که داده‌ها به‌جای API در `localStorage` ذخیره می‌شوند و نیازی به json-server نیست.

## ✅ قوانین اعتبارسنجی

| فیلد               | قانون                       |
| ------------------ | --------------------------- |
| نام و نام خانوادگی | الزامی، حداقل ۳ حرف         |
| ایمیل              | الزامی، معتبر، غیرتکراری    |
| شغل                | اختیاری، حداکثر ۵۰ کاراکتر  |
| تلفن همراه         | اختیاری، فرمت `09xxxxxxxxx` |
