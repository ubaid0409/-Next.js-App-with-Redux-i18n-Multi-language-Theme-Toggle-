import "./globals.css";
import { Providers } from "../lib/Providers";

export const metadata = {
  title: "My Next App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}


// import "./globals.css"; → Ye global CSS file import karta hai jo poore app par apply hoti hai.

// import { Providers } from "../lib/Providers"; → Providers ka component laya jata hai (ye Redux store aur i18n ko wrap karta hai).

// export const metadata... → Next.js ka built-in feature hai. Ye HTML <head> ke andar title add karega.

// RootLayout({ children }) → Ye poore app ka base layout hai. Jitne bhi pages banenge (page.js etc.), unko ye layout wrap karega.

// <Providers>{children}</Providers> → Iska matlab hai ke pura app Redux + i18n ke context mein wrap hoga.