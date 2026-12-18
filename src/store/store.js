import { configureStore } from "@reduxjs/toolkit";
import themeReducer, { THEME_STORAGE_KEY } from "./themeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

// Save the theme whenever it changes so it is restored on the next visit.
store.subscribe(() => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, store.getState().theme.mode);
  } catch (e) {
    // Ignore storage errors.
  }
});
