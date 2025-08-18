"use client";

import { Provider } from "react-redux";
import store from "./store";
import "./i18n"; // ye line ensure karegi ke i18n initialize ho jaye

export function Providers({ children }) {
  return <Provider store={store}>{children}</Provider>;
}


// "use client"; → Ye Next.js ko batata hai ke ye ek client component hai (kyunki Redux hooks client side pe chalte hain).

// import { Provider } from "react-redux"; → Redux ka provider jo React app ko store deta hai.

// import store from "./store"; → Tumhara banaya hua Redux store import ho raha hai.

// import "./i18n"; → i18n translation ko initialize karta hai (taake pehle hi config load ho jaye).

// return <Provider store={store}>{children}</Provider>; → Pure app ko Redux store ke context mein wrap kar raha hai.
