

import MainLayout from "@/components/layout/MainLayout";
import type { Metadata } from "next";
import { Geist_Mono, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--noto-serif-bengali",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "জামিয়া ইসলামিয়া দারুল উলুম রুপগঞ্জ",
  description: "জামিয়া ইসলামিয়া দারুল উলুম রুপগঞ্জ",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (
    <html lang="en">
      <body
        className={`${notoSerifBengali.variable} ${geistMono.variable} antialiased`}
        cz-shortcut-listen="true"
      >
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  );
}
