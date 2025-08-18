import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;


// createSlice → Redux Toolkit ka shortcut jo reducer + actions create karta hai.

// initialState = { theme: "light" } → default theme light hai.

// reducers.toggleTheme → agar theme light hai toh dark kar dega, warna light.

// export { toggleTheme } → ye action component mein dispatch hoga.

// export default themeSlice.reducer; → ye store mein use hota hai.