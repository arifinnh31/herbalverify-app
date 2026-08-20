import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthCallbackHandler } from "@/components/AuthCallbackHandler";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "HerbalVerify | Sistem Verifikasi Keaslian Produk",
  description: "Platform verifikasi keaslian produk herbal & kosmetik. Pastikan produk Anda 100% asli dari produsen resmi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} font-sans h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <AuthCallbackHandler />
        {children}
      </body>
    </html>
  );
}
