// src/app/layout.js
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Welcome to Swadishh",
  description: "Fresh Home Made Food - Ghar ka Khaana",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable}`}>
      <head>
        <meta name="fast2sms" content="mvg6rD3jdvcpjhHTmd42MUrtzv6rrRpA" />
        <link
          rel="icon"
          type="image/png"
          href="https://res.cloudinary.com/dms5iulca/image/upload/v1750419782/SwaDishh_Logo_rdywst.png"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
