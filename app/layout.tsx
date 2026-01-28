import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FST E-Campus",
  description: "Plateforme académique FST",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}