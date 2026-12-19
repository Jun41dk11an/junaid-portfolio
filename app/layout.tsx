
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Junaid Khan | Developer Portfolio",
  description:
    "Portfolio of Junaid Khan — Computer Science and AI/ML student exploring software development, machine learning and creative technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
