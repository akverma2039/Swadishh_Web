// src/app/component/Navbar.js
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400","500","600","700"],
  variable: "--font-poppins",
});

export default function Navbar({
  phone = "+91 93118 77312",
  logoUrl = "https://res.cloudinary.com/dms5iulca/image/upload/v1750419782/SwaDishh_Logo3_hraqfl.png",
  buttonText = "Join us",
  buttonLink = "https://www.moms.swadishh.com/",
  bgColor = "bg-orange-500",
  textColor = "text-white",
}) {
  return (
    <nav className={`${bgColor} sticky top-0 w-full z-50 shadow-md ${poppins.className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className={`hidden sm:flex items-center space-x-2 ${textColor} hover:opacity-80 transition font-sans`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.494a1 1 0 01-.272 1.06l-2.12 2.12a16.001 16.001 0 006.364 6.364l2.12-2.12a1 1 0 011.06-.272l4.494 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
                />
              </svg>
              <span className="font-medium text-sm sm:text-base">{phone}</span>
            </a>

            {/* Logo - mobile */}
            <div className="sm:hidden">
              <Link href="/">
                <Image
                  src={logoUrl}
                  alt="Logo"
                  width={110}
                  height={44}
                  priority
                  className="object-contain cursor-pointer hover:scale-105 transition-transform duration-200"
                />
              </Link>
            </div>
          </div>

          {/* Logo - desktop */}
          <div className="hidden sm:flex justify-center">
            <Link href="/">
              <Image
                src={logoUrl}
                alt="Logo"
                width={110}
                height={44}
                priority
                className="object-contain cursor-pointer hover:scale-105 transition-transform duration-200"
              />
            </Link>
          </div>

          {/* Right Section - Button */}
          <div>
            <Link
              href={buttonLink}
              className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium shadow hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              {buttonText}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
