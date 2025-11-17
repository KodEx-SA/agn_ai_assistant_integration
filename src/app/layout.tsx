import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Global Networks",
  description:
    "Transform your business with our cutting-edge AI solutions. Create intelligent experiences that drive growth and innovation.",
  keywords: [
    "AI",
    "Artificial Intelligence",
    "Machine Learning",
    "AI Solutions",
    "AI Training",
    "AI Consulting",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
