import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/themeSlice";
import langReducer from "../features/langSlice";

const store = configureStore({
  reducer: {
    theme: themeReducer,
    lang: langReducer,
  },
});

export default store;


// configureStore → Redux Toolkit ka function jo reducers ko combine karta hai.

// themeReducer aur langReducer import kiye ja rahe hain.

// store banaya jata hai with reducers:

// theme → light/dark toggle control karta hai.

// lang → app ki current language hold karta hai.

// export default store; → Store ko Providers mein use karne ke liye export kiya.