import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import WhatsAppButton from "./component/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
    <html lang="en">
      <head>
        <meta name="fast2sms" content="mvg6rD3jdvcpjhHTmd42MUrtzv6rrRpA" />
        <link
          rel="icon"
          type="image/png"
          href="https://res.cloudinary.com/dms5iulca/image/upload/v1750419782/SwaDishh_Logo_rdywst.png"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.className} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <WhatsAppButton /> {/* ✅ Always visible on every page */}
        <Footer />
      </body>
    </html>
  );
}
