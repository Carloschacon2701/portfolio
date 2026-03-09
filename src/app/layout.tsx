import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex | Full-Stack Engineer Portfolio",
  description:
    "I build scalable systems and high-performance web applications with modern technologies. Specializing in cloud architecture and reactive interfaces.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="bg-background-dark text-slate-100">
        {children}
      </body>
    </html>
  );
}
