import { useCallback, useEffect, useMemo, useReducer } from "react";
import * as api from "../api/contactsApi";
import { ACTIONS, contactsReducer, initialState } from "./contactsReducer";
import { ActionsContext, StateContext } from "./contactsContexts";

export function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(contactsReducer, initialState);

  const loadContacts = useCallback(async () => {
    dispatch({ type: ACTIONS.FETCH_START });
    try {
      dispatch({
        type: ACTIONS.FETCH_SUCCESS,
        payload: await api.getContacts(),
      });
    } catch (err) {
      dispatch({ type: ACTIONS.FETCH_ERROR, payload: err.message });
    }
  }, []);

  // همگام‌سازی بی‌صدا با سرور (بدون صفحهٔ loading)
  const refreshContacts = useCallback(async () => {
    dispatch({ type: ACTIONS.FETCH_SUCCESS, payload: await api.getContacts() });
  }, []);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  // Action creator ها: اول API، بعد dispatch. خطاها به فراخوان پرتاب می‌شوند.
  const actions = useMemo(
    () => ({
      loadContacts,
      addContact: async (values) =>
        dispatch({
          type: ACTIONS.ADD,
          payload: await api.createContact(values),
        }),
      updateContact: async (id, values) =>
        dispatch({
          type: ACTIONS.UPDATE,
          payload: await api.updateContact(id, values),
        }),
      removeContacts: async (ids) => {
        const results = await Promise.allSettled(ids.map(api.deleteContact));
        if (results.some((r) => r.status === "rejected")) {
          // ممکن است بعضی حذف‌ها روی سرور انجام شده باشند، پس state محلی قابل اعتماد نیست.
          try {
            await refreshContacts();
          } catch {
            /* سرور در دسترس نیست: state فعلی می‌ماند */
          }
          throw new Error("Some contacts could not be deleted");
        }
        dispatch({ type: ACTIONS.REMOVE, payload: ids });
      },
    }),
    [loadContacts, refreshContacts],
  );

  return (
    <StateContext.Provider value={state}>
      <ActionsContext.Provider value={actions}>
        {children}
      </ActionsContext.Provider>
    </StateContext.Provider>
  );
}
