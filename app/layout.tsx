import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deskfolio — lightweight help desk",
  description: "A lightweight, self-hosted help desk for small teams.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
