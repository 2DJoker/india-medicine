import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRICS Forum India 2026",
  description: "Official website of BRICS Forum India 2026"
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
