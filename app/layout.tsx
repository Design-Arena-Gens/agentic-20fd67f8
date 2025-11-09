import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Company AI Assistant",
  description: "Smart AI assistant organized by departments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
