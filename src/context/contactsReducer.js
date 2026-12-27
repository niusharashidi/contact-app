// معماری Flux: View → Action → dispatch → Reducer → State جدید → View
export const ACTIONS = {
  FETCH_START: "FETCH_START",
  FETCH_SUCCESS: "FETCH_SUCCESS",
  FETCH_ERROR: "FETCH_ERROR",
  ADD: "ADD",
  UPDATE: "UPDATE",
  REMOVE: "REMOVE",
};

export const initialState = { items: [], status: "loading", error: null };

export function contactsReducer(state, action) {
  switch (action.type) {
    case ACTIONS.FETCH_START:
      return { ...state, status: "loading", error: null };
    case ACTIONS.FETCH_SUCCESS:
      return { items: action.payload, status: "ready", error: null };
    case ACTIONS.FETCH_ERROR:
      return { ...state, status: "error", error: action.payload };
    case ACTIONS.ADD:
      return { ...state, items: [...state.items, action.payload] };
    case ACTIONS.UPDATE:
      return {
        ...state,
        items: state.items.map((c) =>
          c.id === action.payload.id ? action.payload : c,
        ),
      };
    case ACTIONS.REMOVE:
      return {
        ...state,
        items: state.items.filter((c) => !action.payload.includes(c.id)),
      };
    default:
      return state;
  }
}
