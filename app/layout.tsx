import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { inter, poppins, dmSans, anton } from "@/lib/fonts";
import { defaultMetadata } from "@/lib/metadata";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} ${dmSans.variable} ${anton.variable} ${geistMono.variable} antialiased font-[family-name:var(--font-inter)]`}
      >
        <Header />
        <main className="pt-28 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
