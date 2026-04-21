import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solana Runner Scanner",
  description: "AI-powered Solana meme coin scanner finding the best runners",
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
