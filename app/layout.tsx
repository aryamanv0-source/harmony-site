import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harmony AAC Blocks | Vedsidha Products Private Limited",
  description:
    "Harmony AAC manufactures eco-friendly, lightweight autoclaved aerated concrete blocks from its automated Butibori plant near Nagpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
