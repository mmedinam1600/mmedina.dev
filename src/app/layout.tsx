import type { Metadata } from "next";
import "./globals.css";

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8E4F7FF' },
    { media: '(prefers-color-scheme: dark)', color: '#6A0CADFF' },
  ],
};

export const metadata: Metadata = {
  title: "Portafolio personal de Miguel Angel Medina Martinez",
  description: "Portafolio de Miguel Angel Medina Martinez",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  );
}
