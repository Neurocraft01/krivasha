import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { DataProvider } from "@/context/DataContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krivasha Gifting",
  description: "Premium thoughtful and personalized gifts for every occasion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased font-sans bg-cream-white text-deep-charcoal`}
      >
        <DataProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </DataProvider>
      </body>
    </html>
  );
}
