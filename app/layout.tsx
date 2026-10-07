import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Zubair Mobile Shop | Buy, Sell & Repair Phones",
  description:
    "Buy smartphones, sell your used phone, and get professional mobile repair services. Pakistan's premium smartphone destination.",
  keywords: [
    "mobile repair",
    "buy phone",
    "sell phone",
    "screen repair",
    "battery replacement",
    "Pakistan",
    "Zubair Mobile Shop",
  ],
  openGraph: {
    title: "Zubair Mobile Shop | Buy, Sell & Repair Smartphones",
    description:
      "Interactive 3D smartphone showcase, certified pre-owned phones, trade-in calculator, and 30-minute expert repair booking.",
    url: "https://mobile-shop-xki7-czhmury2i-zubairanwar499-3979s-projects.vercel.app",
    type: "website",
    locale: "en_PK",
    siteName: "Zubair Mobile Shop",
    images: [
      {
        url: "https://mobile-shop-xki7-czhmury2i-zubairanwar499-3979s-projects.vercel.app/images/sequence-3/frame_0180.jpg",
        width: 1280,
        height: 720,
        alt: "Zubair Mobile Shop Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zubair Mobile Shop | Buy, Sell & Repair Smartphones",
    description:
      "Interactive 3D smartphone showcase, certified pre-owned phones, trade-in calculator, and 30-minute expert repair booking.",
    images: [
      "https://mobile-shop-xki7-czhmury2i-zubairanwar499-3979s-projects.vercel.app/images/sequence-3/frame_0180.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className={`${inter.className} transition-colors duration-300 antialiased`}>
        <ThemeProvider>
          <CartProvider>{children}</CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
