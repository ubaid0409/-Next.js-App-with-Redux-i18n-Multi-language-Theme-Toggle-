"use client";

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/themeSlice";
import { setLang } from "../features/langSlice";
import { useTranslation } from "react-i18next";
import i18n from "../lib/i18n";

export default function HomePage() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme);
  const lang = useSelector((state) => state.lang.lang);
  const { t } = useTranslation("common");

  // Ensure i18n stays synced with redux language
  if (i18n.language !== lang) {
    i18n.changeLanguage(lang);
  }

  return (
    <div
      className={
        theme === "dark"
          ? "bg-black text-white h-screen p-5"
          : "bg-white text-black h-screen p-5"
      }
    >
      {/* i18n text */}
      <h1 className="text-2xl font-bold">{t("welcome")}</h1>
      <p className="mt-2">{t("description")}</p>

      {/* Controls */}
      <div className="mt-6 flex gap-4 items-center">
        {/* Theme toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="bg-gray-700 text-white px-4 py-2 rounded"
        >
          Toggle Theme
        </button>

        {/* Language dropdown */}
        <select
          value={lang}
          onChange={(e) => dispatch(setLang(e.target.value))}
          className={
            theme === "dark"
              ? "bg-gray-800 text-white border px-3 py-2 rounded"
              : "bg-white text-black border px-3 py-2 rounded"
          }
        >
          <option value="en">English</option>
          <option value="ur">اردو</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
        </select>
      </div>

      {/* Current states */}
      <div className="mt-6">
        <p>Current Theme: {theme}</p>
        <p>Current Language: {lang}</p>
      </div>
    </div>
  );
}


// "use client"; → Ye component client-side run hoga.

// useDispatch, useSelector → Redux store se data lena aur actions dispatch karna.

// useTranslation("common") → Translation file load hoti hai.

// if (i18n.language !== lang) → i18n aur Redux language ko sync karta hai.

// className → agar theme dark hai toh black background, warna white.

// {t("welcome")} aur {t("description")} → translation JSON se text fetch hota hai.

// dispatch(toggleTheme()) → theme change hoti hai.

// dispatch(setLang(...)) → language change hoti hai.