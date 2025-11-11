import type { Metadata } from "next";
import "./globals.css";
import "react-loading-skeleton/dist/skeleton.css";
import Navbar from "@/components/navbar";
import Providers from "@/components/Provider";
import ReyaChat from "@/components/ReyaChat";

export const metadata: Metadata = {
  title: "Otto Properties - Your Personal AI Real Estate Agent",
  description:
    "Buy, sell, rent, or invest in properties with AI-powered guidance, blockchain transparency, and comprehensive market insights. The Tesla of Real Estate.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Providers>
          <Navbar />
          <main className="pb-16 md:pt-28 pt-24">{children}</main>
          <ReyaChat />
        </Providers>
      </body>
    </html>
  );
}
