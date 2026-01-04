import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Release Builder (Chat + Preview)",
  description: "Two-pane chat + formatted release preview with placeholders, photo, and signature."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 text-neutral-900">{children}</body>
    </html>
  );
}
