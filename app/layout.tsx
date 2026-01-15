import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/context/UIContext";
import { SearchPopup } from "@/components/ui/SearchPopup";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luxury Interior | Design Your Dream Home",
  description: "Minimalist, Luxury Interior Design E-commerce Store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased font-sans bg-primary text-text-primary`}
      >
        <UIProvider>
          <Navbar />
          <div className="flex flex-col min-h-screen">
             <main className="flex-grow">
                {children}
             </main>
             <Footer />
          </div>
          <SearchPopup />
          <CartDrawer />
        </UIProvider>
      </body>
    </html>
  );
}
