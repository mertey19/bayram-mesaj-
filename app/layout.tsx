import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kurban Bayramınız Mübarek Olsun",
  description: "Bu bayramda sana sadece klasik bir mesaj değil; huzur, sağlık, mutluluk ve güzel anılarla dolu küçük bir dilek göndermek istedim.",
  openGraph: {
    title: "Nice Güzel Bayramlara",
    description: "Kalbinize huzur, evinize bereket getiren bir bayram olsun.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full bg-[#0A0F1E] text-[#F5F0E8] antialiased">
        {children}
      </body>
    </html>
  );
}
