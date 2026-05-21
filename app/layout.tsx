import type { Metadata } from "next";
import { Kantumruy_Pro } from 'next/font/google';
import "./globals.css";
import Navigation from "./components/organisms/Navigation/Navigation";

export const kantumruyPro = Kantumruy_Pro({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-kantumruy-pro',
})




export const metadata: Metadata = {
  title: "Paymob",
  description: "paymob home page",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" className={`${kantumruyPro.variable}`}>
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
