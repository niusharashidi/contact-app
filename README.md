# Contact App

A contact manager built with **React** and **Vite**. Data is stored through **json-server** (a fake REST API), state is managed with a Flux-style architecture (`useReducer` + Context API), and forms are built with **React Hook Form** and **Yup**.

## Features

- Add, edit and delete contacts
- Bulk delete
- Search by name or email
- Confirmation modal for every action
- Form validation with Yup (name, unique email, job, mobile phone)
- Success and error toasts, plus an error screen when the server is unreachable
- RTL interface, Vazirmatn font and responsive layout

## Tech Stack

| Area             | Tools                             |
| ---------------- | --------------------------------- |
| UI               | React, Vite                       |
| State management | Context API + `useReducer` (Flux) |
| Forms            | React Hook Form                   |
| Validation       | Yup + `@hookform/resolvers`       |
| Fake API         | json-server                       |

## Project Structure

```
src/
├── api/          # fetch calls to json-server
├── components/   # ContactList, ContactItem, ContactForm, FormField, Modal, Toast, Toolbar
├── context/      # reducer, contexts and provider
├── hooks/        # useToast, useConfirm
├── utils/        # Yup validation schema
├── App.jsx
└── App.css
db.json           # json-server database
```

## Architecture

Data flows in one direction:

```
View → Action → dispatch → Reducer → new State → View
```

- `contactsReducer.js`: pure reducer function and action types
- `ContactsContext.jsx`: the provider and async action creators, which call the API first and then `dispatch`
- `useContacts.js`: the `useContactsState` and `useContactsActions` hooks

The state and the actions live in two separate contexts, so components that only need actions do not re-render when the state changes.

## Getting Started

```bash
git clone https://github.com/niusharashidi/contact-app
cd react-app
npm install
```

The app needs two terminals:

```bash
npm run server   # API at http://localhost:3001
npm run dev      # app at http://localhost:5173
```

> If json-server is not running, the app shows an error message with a "Retry" button.

## Validation Rules

| Field        | Rule                            |
| ------------ | ------------------------------- |
| Full name    | Required, at least 3 characters |
| Email        | Required, valid format, unique  |
| Job          | Optional, at most 50 characters |
| Mobile phone | Optional, format `09xxxxxxxxx`  |

## localStorage Version

The `feature/local-storage` branch is the same app, but stores data in `localStorage` instead of the API, so json-server is not needed.
