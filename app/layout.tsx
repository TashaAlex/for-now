import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Now",
  description: "Mental triage for overthinkers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}