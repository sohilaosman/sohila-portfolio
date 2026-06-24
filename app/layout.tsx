import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sohila Osman | Front-End Developer",
  description:
    "Portfolio of Sohila Osman, React.js / Next.js Front-End Developer and Teaching Assistant.",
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