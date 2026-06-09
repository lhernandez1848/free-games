import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "../componets/NavBar";
import Footer from "../componets/Footer";
import Sidebar from "../componets/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free Games",
  description: "A set of free-to-play games for PC and consoles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-norepeat`}>
        <Sidebar />
        <div className="p-2 sm:ml-64 min-h-screen">
          <NavBar />
          {children}
          <Footer />  
        </div>             
      </body>
    </html>
  );
}
