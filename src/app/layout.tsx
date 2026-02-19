import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { ImageKitProvider } from "@imagekit/next";

export const metadata: Metadata = {
  title: "ShopTech - Your Tech & Fashion Destination",
  description: "Shop the latest in tech gadgets, fashion, and home essentials with fast shipping and easy returns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          <CartProvider>
            <ImageKitProvider urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!}>
              <Navbar />
              <main id="main-content" className="pt-28">
                {children}
              </main>
              <BottomNav />
            </ImageKitProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
