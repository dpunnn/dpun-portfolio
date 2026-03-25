import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dpun - Full Stack Developer",
  description: "Portfolio of Dpun - CSSE @ BINUS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
