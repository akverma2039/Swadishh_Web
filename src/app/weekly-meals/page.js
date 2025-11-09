"use client";
import { useState } from "react";
import { momsData } from "./momsData";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function WeeklyMealsPage() {
  const [showPopup, setShowPopup] = useState(false);
  const [imagePopup, setImagePopup] = useState(null);
  const [activeMom] = useState(0);
  const deliveryFee = 49;

  // ✅ Added close popup function
  const closePopup = () => {
    setShowPopup(false);
  };

  // ✅ Improved and fixed order timing logic
  const handleOrderClick = (meal) => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();

    const startTime = 7 * 60; // 7:00 AM in minutes
    const endTime = 11 * 60; // 11:00 AM in minutes
    const currentTime = hour * 60 + minute;

    if (currentTime >= startTime && currentTime < endTime) {
      const message = `Hi! 👋 I’d like to order *${meal.name} (${meal.day})* from Swadishh 🍛`;
      window.open(
        `https://wa.me/919311877312?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    } else {
      setShowPopup(true);
    }
  };

  const handleSubscribe = (plan) => {
    const message = `Hey 👋, I’m interested in the *${plan}* from *${momsData[activeMom].name}*.\n\nPlease share more details 💬`;
    window.open(
      `https://wa.me/919311877312?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const totalAmount = momsData[activeMom].meals.reduce(
    (sum, meal) => sum + meal.newPrice + deliveryFee,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-100 py-10 px-4 md:px-10">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-orange-600 mb-10">
        🍽️ Weekly Meal Plan
      </h1>

      {/* 🌟 Weekly Meals Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {momsData[activeMom].meals.map((meal, i) => {
          const totalPrice = meal.newPrice + deliveryFee;
          return (
            <motion.div
              whileHover={{ scale: 1.03, y: -4 }}
              key={i}
              className="bg-white rounded-2xl shadow-md border border-orange-100 hover:shadow-orange-300 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative group cursor-pointer">
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  onClick={() => setImagePopup(meal.image)}
                />
                <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs px-3 py-1 rounded-full shadow">
                  {meal.day}
                </span>
              </div>

              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {meal.name}
                  </h3>

                  {/* ⭐ Rating */}
                  <div className="flex items-center mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={18}
                        className={`${
                          star <= meal.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-600">
                      ({meal.rating.toFixed(1)})
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                    {meal.desc}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between text-sm text-gray-700 mb-1">
                    <span>Meal Price:</span>
                    <span>₹{meal.newPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-700 mb-1">
                    <span>Delivery Fee:</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold mb-3 border-t border-gray-100 pt-2">
                    <span>Total:</span>
                    <span className="text-orange-600">₹{totalPrice}</span>
                  </div>
                  <button
                    onClick={() => handleOrderClick(meal)}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2.5 rounded-full text-sm font-medium shadow hover:from-orange-600 hover:to-orange-700 transition-all"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Weekly Total */}
      <div className="mt-12 bg-white rounded-2xl shadow-md p-6 border border-orange-100 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Weekly Total (including delivery)
        </h2>
        <p className="text-orange-600 text-3xl font-bold">₹{totalAmount}</p>
      </div>

      {/* 💳 Subscription Plans Section */}
      {/* 🌟 Swadishh Subscription Plans - Dynamic UI Revamp */}
      <div className="max-w-7xl mx-auto mt-20 px-4 text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-extrabold text-orange-500 mb-3">
            <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Choose Your Plan
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Homemade meals, packed with mom’s love ❤️ — pick a plan that fits
            your lifestyle and enjoy daily comfort food with savings that make
            you smile.
          </p>
        </motion.div>

        {/* 💡 Savings Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-r from-orange-100 to-yellow-50 border border-orange-200 shadow-lg rounded-2xl py-3 mb-12 flex justify-center items-center gap-2"
        >
          <p className="text-orange-700 font-medium text-sm sm:text-base">
            🍱 Try Before You Subscribe! Get{" "}
            <span className="text-orange-600 text-lg">
              {" "}
              <b>1 Free Tasting Meal</b>
            </span>{" "}
            when you take any subscription plan. Experience the love and taste
            of our home chefs ❤️
          </p>
        </motion.div>

        {/* 🧡 Subscription Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* 🌱 Starter Plan */}
          <div className="relative bg-white/90 backdrop-blur-lg rounded-3xl border border-orange-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-300 to-yellow-300"></div>
            <div className="p-8 flex flex-col items-center">
              <p className="text-sm bg-orange-50 text-orange-600 px-3 py-1 rounded-full mb-3">
                Best for Starters 🌱
              </p>
              <h3 className="text-2xl font-semibold text-orange-600">
                Starter Plan
              </h3>
              <p className="text-sm text-gray-500 mb-3">1 Week • 6 Meals</p>
              <div className="mb-2">
                <span className="text-gray-400 line-through text-sm">
                  ₹1499
                </span>{" "}
                <span className="text-orange-500 font-bold text-3xl">
                  ₹1049
                </span>
              </div>
              <p className="text-green-600 text-xs mb-5">Save ₹450</p>
              <ul className="text-sm text-gray-600 mb-8 space-y-2 text-left">
                <li>✅ 6 Meals (Mon–Sat)</li>
                <li>✅ Free Delivery</li>
                <li>✅ WhatsApp Chat Support</li>
              </ul>
              <a
                href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20I’d%20love%20to%20subscribe%20to%20the%20Starter%20Plan!%20Can%20you%20share%20next%20steps%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Subscribe Now
              </a>
            </div>
          </div>

          {/* 💛 Standard Plan */}
          <div className="relative bg-gradient-to-br from-orange-50 via-white to-orange-100 rounded-3xl border border-orange-200 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
              💛 Most Popular
            </div>
            <div className="p-8 flex flex-col items-center">
              <h3 className="text-2xl font-semibold text-orange-600 mt-2">
                Standard Plan
              </h3>
              <p className="text-sm text-gray-500 mb-3">2 Weeks • 12 Meals</p>
              <div className="mb-2">
                <span className="text-gray-400 line-through text-sm">
                  ₹2499
                </span>{" "}
                <span className="text-orange-500 font-bold text-3xl">
                  ₹1999
                </span>
              </div>
              <p className="text-green-600 text-xs mb-5">Save ₹500</p>
              <ul className="text-sm text-gray-700 mb-8 space-y-2 text-left">
                <li>✅ 12 Meals (Mon–Sat × 2 Weeks)</li>
                <li>✅ Free Sweet Dish Every Friday 🍮</li>
                <li>✅ Pause / Resume Anytime</li>
                <li>✅ Quick WhatsApp Support</li>
              </ul>
              <a
                href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20I’m%20interested%20in%20the%20Standard%20Plan!%20Please%20help%20me%20subscribe%20😊"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Subscribe Now
              </a>
            </div>
          </div>

          {/* 💼 Office Plan */}
          <div className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white rounded-3xl shadow-xl hover:shadow-orange-400/50 hover:-translate-y-2 transition-all duration-300">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white text-orange-600 text-xs px-3 py-1 rounded-full font-semibold shadow-md">
              💼 Office Plan
            </div>
            <div className="p-8 flex flex-col items-center">
              <h3 className="text-2xl font-bold mt-2">Office Plan</h3>
              <p className="text-orange-100 text-sm mb-3">
                1 Week • Team Meals
              </p>
              <div className="mb-2">
                <span className="text-orange-200 line-through text-sm">
                  ₹1049
                </span>{" "}
                <span className="text-white font-bold text-3xl">₹949</span>
              </div>
              <p className="text-green-100 text-xs mb-5">
                Save More in Groups 🎉
              </p>
              <ul className="text-sm text-orange-50 mb-8 space-y-2 text-left">
                <li>✅ Group of 3–10 People</li>
                <li>✅ One Shared Delivery</li>
                <li>✅ WhatsApp Group Support</li>
                <li>✅ Free Friday Dessert 🍨</li>
              </ul>
              <a
                href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20our%20team%20wants%20to%20try%20the%20Office%20Plan!%20Please%20share%20details%20🙌"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-orange-600 px-6 py-2 rounded-full font-semibold hover:bg-orange-100 hover:scale-105 shadow-lg transition-all duration-300"
              >
                Get Office Plan
              </a>
            </div>
          </div>

          {/* ⭐ Premium Plan */}
          <div className="relative bg-white/90 backdrop-blur-lg border border-yellow-200 rounded-3xl shadow-xl hover:shadow-yellow-400/40 hover:-translate-y-2 transition-all duration-300">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
              ⭐ Premium Choice
            </div>
            <div className="p-8 flex flex-col items-center">
              <h3 className="text-2xl font-semibold text-yellow-600 mt-2">
                Premium Plan
              </h3>
              <p className="text-sm text-gray-500 mb-3">1 Month • 24 Meals</p>
              <div className="mb-2">
                <span className="text-gray-400 line-through text-sm">
                  ₹4849
                </span>{" "}
                <span className="text-yellow-600 font-bold text-3xl">
                  ₹3999
                </span>
              </div>
              <p className="text-green-600 text-xs mb-5">Save ₹850</p>
              <ul className="text-sm text-gray-600 mb-8 space-y-2 text-left">
                <li>✅ 24 Meals (Mon–Sat | Full Month)</li>
                <li>✅ 2 Free Sunday Specials 🍛</li>
                <li>✅ Preferred Delivery Slot</li>
                <li>✅ Skip / Swap Dishes Anytime</li>
                <li>✅ Cancel Anytime</li>
              </ul>
              <a
                href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20I’d%20love%20to%20go%20for%20the%20Premium%20Plan!%20Can%20you%20guide%20me%20with%20next%20steps%20🤩"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Subscribe Now
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer Note */}
        <p className="text-xs sm:text-sm text-gray-500 mt-12 max-w-md mx-auto leading-relaxed">
          💛 Every subscription includes free delivery, hygienic packaging, and
          that unbeatable taste of mom-cooked food, fresh daily from Gurgaon
          kitchens.
        </p>
      </div>

      {/* Order Time Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-3xl shadow-2xl w-11/12 max-w-sm p-8 text-center animate-fadeIn">
            <h3 className="text-xl font-semibold text-orange-600 mb-3">
              🚫 Order Time Closed
            </h3>
            <p className="text-gray-700 mb-6">
              Sorry! Our order window is open from <b>7 AM – 11 AM</b> every
              day. Please try again tomorrow morning 🌅
            </p>
            <button
              onClick={closePopup}
              className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
