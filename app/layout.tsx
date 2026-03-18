import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ali Sahat Pardomuan Manullang — Portfolio",
  description:
    "Personal portfolio of Ali Sahat Pardomuan Manullang — Web Developer, creating modern digital experiences.",
  keywords: ["portfolio", "web developer", "frontend", "fullstack", "next.js"],
  authors: [{ name: "Ali Sahat Pardomuan Manullang" }],
  openGraph: {
    title: "Ali Sahat Pardomuan Manullang — Portfolio",
    description: "Web Developer creating modern digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${firaCode.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
