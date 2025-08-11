// components/DownloadApp.js
import Image from "next/image";
import { Smartphone } from "lucide-react";

export default function DownloadApp({
  title = "Download the App Now !",
  subtitle = "App will be available soon.",
  googlePlayImg = "/google-play-badge.png",
  appStoreImg = "/app-store-badge.png",
  googlePlayLink = "#",
  appStoreLink = "#",
  mockupImg = "https://res.cloudinary.com/dms5iulca/image/upload/v1754906168/ChatGPT_Image_Aug_11_2025_03_23_04_PM_rtzmfb_e_background_removal_f_png_wfnoxx.png",
}) {
  return (
    <section className="bg-white text-orange-600 py-16 px-8 rounded-3xl shadow-lg flex flex-col-reverse md:flex-row items-center gap-12 overflow-hidden ">
      {/* Left Content */}
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl font-extrabold flex items-center justify-center md:justify-start gap-3">
          <Smartphone className="w-9 h-9 text-orange-500 animate-bounce" />
          {title}
        </h2>
        <p className="text-lg mt-4 text-orange-500 max-w-lg mx-auto md:mx-0 leading-relaxed">
          {subtitle}
        </p>

        {/* Store Buttons */}
        <div className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
          <a
            href={googlePlayLink}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-110"
          >
            <Image
              src={googlePlayImg}
              alt="Get it on Google Play"
              width={170}
              height={55}
              className="rounded-lg border border-orange-300 shadow-sm hover:shadow-lg"
            />
          </a>
          <a
            href={appStoreLink}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-110"
          >
            <Image
              src={appStoreImg}
              alt="Download on the App Store"
              width={170}
              height={55}
              className="rounded-lg border border-orange-300 shadow-sm hover:shadow-lg"
            />
          </a>
        </div>
      </div>

      {/* Right Mockup */}
      <div className="flex-1 flex justify-center relative z-10">
        <div className="relative">
          {/* Subtle permanent glow behind the image */}
          <div className="absolute -inset-6 bg-orange-100 blur-3xl rounded-3xl pointer-events-none z-0" />

          <Image
            src={mockupImg}
            alt="App Preview"
            width={320}
            height={320}
            priority
            className="rounded-2xl  relative z-10 transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
