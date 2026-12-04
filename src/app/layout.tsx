import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "TORQUE RC",
    description: "Our Next.js learning project",
};

export default function RootLayout({children}:LayoutProps<"/">){
  return (
    <html lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
    <body className="min-h-full flex flex-col">

    
    <nav className="bg-black text-white p-5 flex gap-5">
       <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/about">About</Link>
        <Link href="/login">Login</Link>
    </nav>

    <div className="flex-1">
      {children}
    </div>

    <footer className="border-t p-5">
        TORQUE RC - All rights reserved
    </footer>


    </body>

    </html>
  )
}