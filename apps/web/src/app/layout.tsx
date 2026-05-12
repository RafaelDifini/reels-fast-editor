import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reel Fast Editor",
  description: "Reel Fast Editor",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
