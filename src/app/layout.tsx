import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import SmoothScroll from "@/components/ui/smooth-scroll";
import CustomCursor from "@/components/ui/custom-cursor";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevelopIN | Premium Digital Agency",
  description: "Crafting digital experiences that matter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased selection:bg-white/20 selection:text-white bg-background text-foreground overflow-x-hidden`}>
        <SmoothScroll>
          <CustomCursor />
          {children}
          <Navbar />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
