## Overview

This project is a Next.js based application that:
• Uses Redux for state management (Theme and Language).
• Uses i18next for multi-language support.
• Is styled with Tailwind CSS.

## Architecture Flow

1. layout.js → Root layout file, wraps Providers.
2. Providers.js → Initializes Redux and i18n.
3. store.js → Configures Redux store (theme + lang).
4. themeSlice.js → Handles Light/Dark mode.
5. langSlice.js → Handles language selection.
6. i18n.js → Initializes i18next with translations.
7. page.js → Renders UI, handles state and translations.
8. public/locales/* → Stores translations in JSON files.
9. next-i18next.config.js → Defines supported languages.

## Flowchart

App Start → layout.js → Providers.js → Store + i18n → page.js → User Actions → Redux Update
→ i18n Sync**

## Key Features

■ Multi-language support (EN, UR, FR, DE)
■ Redux-based global state management
■ Theme toggle (Light/Dark mode)
■ Dynamic translations with i18next
■ Clean modular folder structure**
