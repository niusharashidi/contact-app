import { useContext } from "react";
import { ActionsContext, StateContext } from "./contactsContexts";

function useRequired(ctx, name) {
  const value = useContext(ctx);
  if (!value) throw new Error(`${name} must be used inside <ContactsProvider>`);
  return value;
}

export const useContactsState = () =>
  useRequired(StateContext, "useContactsState");
export const useContactsActions = () =>
  useRequired(ActionsContext, "useContactsActions");
