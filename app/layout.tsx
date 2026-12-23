import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LLM Evaluation & Observability Platform",
  description: "Dashboard demo for LLM eval runs. Sample data only: no model is called."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
