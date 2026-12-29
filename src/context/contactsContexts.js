import { createContext } from "react";

// دو Context جدا: کامپوننت‌هایی که فقط action لازم دارند با تغییر state دوباره رندر نمی‌شوند.
export const StateContext = createContext(null);
export const ActionsContext = createContext(null);
