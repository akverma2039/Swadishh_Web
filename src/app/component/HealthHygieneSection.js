"use client";
import Image from "next/image";

export default function HealthHygieneSection() {
  const hygienePoints = [
    "High-quality ingredients for great taste and nutrition.",
    "Balanced, delicious meals for all kinds of dietary needs.",
    "Prepared in hygienic kitchens.",
  ];

  return (
    <section className="bg-gradient-to-b from-orange-50 to-white px-6 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Left Content */}
      <div
        className="flex-1"
        data-aos="fade-right"
        data-aos-duration="800"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
          Health & Hygiene
        </h2>
        <ul className="space-y-4 text-gray-700 text-lg">
          {hygienePoints.map((point, index) => (
            <li
              key={index}
              className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-300"
            >
              <span className="text-orange-500 text-xl mt-[2px]">✦</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Content */}
      <div
        className="flex-1 relative flex justify-center"
        data-aos="fade-left"
        data-aos-duration="800"
      >
        <div className="relative w-64 md:w-80 animate-float">
          <Image
            src="https://res.cloudinary.com/dms5iulca/image/upload/v1754902823/woman-cooking-food-stove-with-pan-food_979520-165534_a9ljil.jpg"
            alt="Cooking in hygienic kitchen"
            width={400}
            height={800}
            className="rounded-2xl shadow-lg"
          />
          {/* Decorative Glow */}
          <div className="absolute -inset-4 rounded-3xl bg-orange-200 opacity-30 blur-3xl"></div>
        </div>
      </div>

      {/* Floating Animation */}
      <style jsx>{`
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
      `}</style>
    </section>
  );
}
