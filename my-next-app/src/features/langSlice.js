import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  lang: "en",
};

const langSlice = createSlice({
  name: "lang",
  initialState,
  reducers: {
    setLang: (state, action) => {
      state.lang = action.payload; // dynamic set
    },
  },
});

export const { setLang } = langSlice.actions;
export default langSlice.reducer;


// Default language en set hai.

// setLang action dispatch karne se language change hoti hai (value action.payload se aati hai).

// Reducer ko export kiya jata hai store mein use ke liye.