import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Design Patterns from Pain",
  description:
    "Learn design patterns from the problems that make them necessary.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  );
}
