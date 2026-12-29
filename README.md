# Contact App

A mobile-first contact manager built with **React** and **Vite**. Data is stored through **json-server** (a fake REST API), state is managed with a Flux-style architecture (`useReducer` + Context API), forms use **React Hook Form** with **Yup**, and styling is done with **CSS Modules**.

## Features

- Add, edit and delete contacts
- Bulk delete (if some requests fail, the list is re-synced with the server)
- Search by first name, last name or email
- Confirmation modal for every action
- Form validation with Yup (first name, last name, unique email, job, mobile phone)
- Success and error toasts, plus an error screen when the server is unreachable
- Mobile-first responsive layout with a clean English (LTR) interface

## Tech Stack

| Area | Tools |
| --- | --- |
| UI | React, Vite |
| Styling | CSS Modules |
| State management | Context API + `useReducer` (Flux) |
| Forms | React Hook Form |
| Validation | Yup + `@hookform/resolvers` |
| Fake API | json-server |

## Project Structure

```
src/
├── api/            # fetch calls to json-server
├── components/
│   ├── ui/         # shared Button, Input and Icon
│   └── ...         # ContactList, ContactItem, ContactForm, FormField, Toolbar,
│                   # Modal, Toast, Hero, PageHeader, StatusScreen
├── context/        # reducer, contexts and provider
├── hooks/          # useToast, useConfirm, useContactHandlers
├── utils/          # Yup schema, search and helpers
├── App.jsx
├── index.css       # global tokens and reset
└── main.jsx
db.json             # json-server database
```

## Architecture

Data flows in one direction:

```
View → Action → dispatch → Reducer → new State → View
```

- `contactsReducer.js`: pure reducer function and action types
- `ContactsContext.jsx`: the provider and async action creators, which call the API first and then `dispatch`
- `useContacts.js`: the `useContactsState` and `useContactsActions` hooks
- `useContactHandlers.js`: the "confirm modal → API call → toast" flow for add, edit and delete

State and actions live in two separate contexts, so components that only need actions do not re-render when the state changes.

## Getting Started

```bash
git clone https://github.com/niusharashidi/contact-app.git
cd contact-app
npm install
```

The app needs two terminals:

```bash
npm run server   # API at http://localhost:3001
npm run dev      # app at http://localhost:5173
```

> If json-server is not running, the app shows an error message with a "Retry" button.

## Validation Rules

| Field | Rule |
| --- | --- |
| First name | Required, at least 2 characters |
| Last name | Optional, at most 40 characters |
| Email | Required, valid format, unique |
| Job | Optional, at most 50 characters |
| Mobile phone | Optional, format `09xxxxxxxxx` |
