import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    lng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;


// i18next library import hoti hai.

// Backend se translation files (public/locales/...) load hote hain.

// initReactI18next → React ke saath integration karta hai.

// .init({ fallbackLng: "en", lng: "en" }) → default language English.

// escapeValue: false → HTML injection prevent karta hai.