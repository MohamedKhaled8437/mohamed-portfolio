import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mohamed Khaled | Full Stack PHP Developer",
  description:
    "Portfolio of Mohamed Khaled Hamed — Full Stack PHP Developer specializing in Laravel, PHP, MySQL, and modern web development.",
  keywords: [
    "Mohamed Khaled",
    "Full Stack Developer",
    "PHP Developer",
    "Laravel Developer",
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
