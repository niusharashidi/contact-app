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

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  // Action creators: talk to the API first, then dispatch. Errors propagate to the caller.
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
        await Promise.all(ids.map(api.deleteContact));
        dispatch({ type: ACTIONS.REMOVE, payload: ids });
      },
    }),
    [loadContacts],
  );

  return (
    <StateContext.Provider value={state}>
      <ActionsContext.Provider value={actions}>
        {children}
      </ActionsContext.Provider>
    </StateContext.Provider>
  );
}
