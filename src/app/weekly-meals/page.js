"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { momsData } from "./momsData";

export default function MealsPage() {
  const [activeMom, setActiveMom] = useState(0);

  const handleOrder = (meal) => {
    const msg = `Hey Swadishh 👋\nI’d like to order *${meal.name}* (${meal.day}) from ${momsData[activeMom].name}.`;
    window.open(`https://wa.me/919311877312?text=${encodeURIComponent(msg)}`);
  };

  const handleSubscribe = (momName, planName) => {
    const msg = `Hey Swadishh 👋\nI’d like to subscribe to the *${planName} Plan* from ${momName} 💛\nPlease share payment details.`;
    window.open(`https://wa.me/919311877312?text=${encodeURIComponent(msg)}`);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 px-4 sm:px-8 py-10">
      {/* Heading Section */}
      <div className="text-center mb-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-orange-500"
        >
          Swadishh Weekly Meals 🍱
        </motion.h1>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Discover homemade flavors made by loving moms in your city. Taste the
          comfort of home-cooked meals, delivered with love ❤️
        </p>
      </div>

      {/* Moms Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {momsData.map((mom, index) => (
          <button
            key={index}
            onClick={() => setActiveMom(index)}
            className={`px-5 py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${
              activeMom === index
                ? "bg-orange-500 text-white shadow-lg"
                : "bg-orange-100 text-orange-600 hover:bg-orange-200"
            }`}
          >
            {mom.name}
          </button>
        ))}
      </div>

      {/* Mom’s Carousel Meals */}
      <div className="relative max-w-5xl mx-auto">
        <motion.div
          key={activeMom}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex overflow-x-auto gap-5 snap-x snap-mandatory pb-4 scrollbar-hide"
        >
          {momsData[activeMom].meals.map((meal, idx) => (
            <div
              key={idx}
              className="min-w-[80%] sm:min-w-[45%] md:min-w-[30%] bg-white rounded-2xl shadow-md border border-gray-100 snap-center overflow-hidden transform transition-all duration-300 hover:scale-[1.03]"
            >
              <div className="relative w-full h-48">
                <Image
                  src={meal.image}
                  alt={meal.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex flex-col justify-between h-[230px]">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                      {meal.day}
                    </span>
                    <div className="flex items-center text-yellow-400 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={
                            i < Math.round(meal.rating) ? "#facc15" : "none"
                          }
                          strokeWidth={1.5}
                        />
                      ))}
                      <span className="ml-1 text-gray-600 text-xs">
                        {meal.rating}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-lg text-gray-800">
                    {meal.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{meal.desc}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-gray-400 line-through text-sm">
                      ₹{meal.oldPrice}
                    </span>
                    <span className="text-orange-500 font-semibold text-lg">
                      ₹{meal.newPrice}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleOrder(meal)}
                  className="mt-4 bg-orange-500 text-white py-2 rounded-full font-medium text-sm hover:bg-orange-600 shadow-md transition-all duration-300"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 🔸 Subscription Plans Section (Revamped) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-6xl mx-auto mt-14 text-center"
      >
        <h1 className="text-4xl font-bold text-orange-500 mb-3 tracking-wide">
          <u>Subscription Plans</u>
        </h1>
        <br />
        <h2 className="text-3xl font-bold text-orange-600 mb-3">
          {momsData[activeMom].name}
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Experience {momsData[activeMom].name}’s handmade meals, packed with
          love and warmth. Pick the plan that fits your taste, routine, and
          team!
        </p>

        <div className="flex flex-col sm:grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* 🌱 Starter Plan */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative bg-white/90 backdrop-blur-sm border border-orange-100 rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg hover:border-orange-300 transition-all duration-300"
          >
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full font-medium shadow-sm">
              Best for Starters 🌱
            </div>
            <h3 className="text-lg font-semibold text-orange-600 mt-3">
              Starter Plan
            </h3>
            <p className="text-sm text-gray-500">1 Week • 6 Meals</p>

            <div className="mt-4 mb-3">
              <span className="text-gray-400 line-through text-sm">₹1499</span>{" "}
              <span className="text-orange-500 font-bold text-2xl">₹1049</span>
            </div>
            <p className="text-green-600 text-xs font-medium mb-4">Save ₹450</p>

            <ul className="text-sm text-gray-600 mb-6 space-y-2 text-left">
              <li>✅ 6 Meals (Mon–Sat)</li>
              <li>✅ Free Delivery</li>
              <li>✅ WhatsApp Chat Support</li>
            </ul>

            <button
              onClick={() =>
                handleSubscribe(momsData[activeMom].name, "Starter Plan")
              }
              className="bg-orange-500 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-orange-600 shadow-md transition-all duration-300"
            >
              Subscribe Now
            </button>
          </motion.div>

          {/* 💛 Standard Plan */}
          <motion.div
            whileHover={{ scale: 1.07 }}
            className="relative bg-gradient-to-b from-orange-50 via-white to-orange-50 border border-orange-300 rounded-2xl shadow-md p-7 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300"
          >
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
              💛 Most Popular
            </div>
            <h3 className="text-lg font-semibold text-orange-600 mt-3">
              Standard Plan
            </h3>
            <p className="text-sm text-gray-500">2 Weeks • 12 Meals</p>

            <div className="mt-4 mb-3">
              <span className="text-gray-400 line-through text-sm">₹2499</span>{" "}
              <span className="text-orange-500 font-bold text-2xl">₹1999</span>
            </div>
            <p className="text-green-600 text-xs font-medium mb-4">Save ₹500</p>

            <ul className="text-sm text-gray-700 mb-6 space-y-2 text-left">
              <li>✅ 12 Meals (Mon–Sat × 2 Weeks)</li>
              <li>✅ Free Sweet Dish Every Friday</li>
              <li>✅ Pause / Resume Subscription Anytime</li>
              <li>✅ Quick WhatsApp Support</li>
            </ul>

            <button
              onClick={() =>
                handleSubscribe(momsData[activeMom].name, "Standard Plan")
              }
              className="bg-orange-500 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-orange-600 shadow-md transition-all duration-300"
            >
              Subscribe Now
            </button>
          </motion.div>

          {/* 💼 Office Plan - Hero Highlight */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="relative bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600
  text-white rounded-2xl p-8 flex flex-col items-center text-center
  shadow-xl border border-orange-300 transition-all duration-300 hover:shadow-orange-400/50
  sm:col-start-3"
          >
            <div className="absolute inset-0 rounded-2xl bg-orange-500 opacity-10 blur-2xl animate-pulse" />
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white text-orange-500 text-xs px-3 py-1 rounded-full font-semibold shadow-md z-10">
              💼 Office Plan (Team Popular)
            </div>

            <h3 className="text-xl font-bold mt-3 z-10">Office Plan</h3>
            <p className="text-orange-100 text-sm z-10">1 Week • Mon–Sat</p>

            <div className="mt-4 mb-3 z-10">
              <span className="text-orange-200 line-through text-sm">
                ₹1049
              </span>{" "}
              <span className="text-white font-bold text-3xl">₹949</span>
            </div>
            <p className="text-green-100 text-xs font-medium mb-4 z-10">
              Save More in Groups 🎉
            </p>

            <ul className="text-sm text-orange-50 mb-6 space-y-2 text-left z-10">
              <li>✅ Group of 3–10 Colleagues</li>
              <li>✅ One Shared Delivery Drop</li>
              <li>✅ WhatsApp Group Support</li>
              <li>✅ Free Friday Dessert</li>
            </ul>

            <button
              onClick={() =>
                handleSubscribe(momsData[activeMom].name, "Office Plan")
              }
              className="bg-white text-orange-600 px-6 py-2 rounded-full font-semibold text-sm hover:bg-orange-100 shadow-md transition-all duration-300 z-10"
            >
              Get Office Plan
            </button>
          </motion.div>

          {/* ⭐ Premium Plan */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative bg-white/95 border border-yellow-200 rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg hover:border-yellow-400 transition-all duration-300"
          >
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
              ⭐ Premium Choice
            </div>
            <h3 className="text-lg font-semibold text-yellow-600 mt-3">
              Premium Plan
            </h3>
            <p className="text-sm text-gray-500">1 Month • 24 Meals</p>

            <div className="mt-4 mb-3">
              <span className="text-gray-400 line-through text-sm">₹4849</span>{" "}
              <span className="text-yellow-600 font-bold text-2xl">₹3999</span>
            </div>
            <p className="text-green-600 text-xs font-medium mb-4">Save ₹850</p>

            <ul className="text-sm text-gray-600 mb-6 space-y-2 text-left">
              <li>✅ 24 Meals (Mon–Sat | Full Month)</li>
              <li>✅ Free 2 Sunday Special Meals 🍛</li>
              <li>✅ Preferred Delivery Slot</li>
              <li>✅ Skip / Swap Dishes Anytime</li>
              <li>✅ Cancel Anytime Subscription</li>
            </ul>

            <button
              onClick={() =>
                handleSubscribe(momsData[activeMom].name, "Premium Plan")
              }
              className="bg-yellow-500 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-yellow-600 shadow-md transition-all duration-300"
            >
              Subscribe Now
            </button>
          </motion.div>
        </div>

        <p className="text-xs sm:text-sm text-gray-500 mt-10 max-w-lg mx-auto">
          Note: Every subscription from {momsData[activeMom].name} includes home
          delivery, verified ingredients, and meals made with pure love 💛
        </p>
      </motion.div>

      {/* Note */}
      <div className="text-center text-xs sm:text-sm text-gray-500 mt-10 max-w-lg mx-auto">
        <p>
          Note: Images shown are for visual representation only. Actual food
          will be similar in taste and portion, but presentation may vary.
        </p>
      </div>
    </div>
  );
}
