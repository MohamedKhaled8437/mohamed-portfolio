import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mohamed Khaled | Full Stack PHP Developer | Backend-Focused",
  description:
    "Portfolio of Mohamed Khaled Hamed — Full Stack PHP Developer | Backend-Focused, specializing in PHP, Laravel, MySQL, RESTful APIs, and scalable web applications.",
  keywords: [
    "Mohamed Khaled",
    "Full Stack PHP Developer",
    "Backend Developer",
    "Laravel Developer",
    "PHP Developer",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
