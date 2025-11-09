"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { momsData } from "./momsData";

export default function WeeklyMealsPage() {
  const [showPopup, setShowPopup] = useState(false);
  const [imagePopup, setImagePopup] = useState(null);
  const [activeMom] = useState(0);
  const deliveryFee = 49;

  const handleOrderClick = (meal) => {
    const now = new Date();
    const currentHour = now.getHours();

    if (currentHour >= 7 && currentHour < 11) {
      const message = `Hi! I want to order the *${meal.name} (${meal.day})* meal from Swadishh 🍱`;
      const whatsappURL = `https://wa.me/919311877312?text=${encodeURIComponent(
        message
      )}`;
      window.open(whatsappURL, "_blank");
    } else {
      setShowPopup(true);
    }
  };

  const handleSubscribe = (momName, planName) => {
    const message = `Hi! I’m interested in the *${planName}* from *${momName}* via Swadishh 🧡`;
    const whatsappURL = `https://wa.me/919311877312?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappURL, "_blank");
  };

  const closePopup = () => setShowPopup(false);
  const closeImagePopup = () => setImagePopup(null);

  const totalAmount = momsData[0].meals.reduce(
    (sum, meal) => sum + meal.newPrice + deliveryFee,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-10 px-4 md:px-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-orange-600 mb-8">
        🍽️ Weekly Meal Plan
      </h1>

      {/* Table Section */}
      <div className="overflow-x-auto shadow-xl rounded-2xl border border-orange-200 bg-white">
        <table className="min-w-full text-left text-gray-800">
          <thead className="bg-orange-100 text-orange-700 uppercase text-sm">
            <tr>
              <th className="py-3 px-4">Day</th>
              <th className="py-3 px-4">Meal</th>
              <th className="py-3 px-4">Description</th>
              <th className="py-3 px-4">Image</th>
              <th className="py-3 px-4 text-center">Price (₹)</th>
              <th className="py-3 px-4 text-center">Delivery Fee (₹)</th>
              <th className="py-3 px-4 text-center">Order</th>
            </tr>
          </thead>
          <tbody>
            {momsData[0].meals.map((meal, index) => (
              <tr
                key={index}
                className="border-b border-orange-100 hover:bg-orange-50 transition"
              >
                <td className="py-4 px-4 font-medium">{meal.day}</td>
                <td className="py-4 px-4 font-semibold text-gray-900">
                  {meal.name}
                </td>
                <td className="py-4 px-4 text-gray-600">{meal.desc}</td>
                <td className="py-4 px-4">
                  <img
                    src={meal.image}
                    alt={meal.name}
                    className="w-16 h-16 object-cover rounded-xl shadow-sm border cursor-pointer hover:scale-105 transition"
                    onClick={() => setImagePopup(meal.image)}
                  />
                </td>
                <td className="py-4 px-4 text-center font-semibold text-gray-800">
                  ₹{meal.newPrice}
                </td>
                <td className="py-4 px-4 text-center text-gray-700">
                  ₹{deliveryFee}
                </td>
                <td className="py-4 px-4 text-center">
                  <button
                    onClick={() => handleOrderClick(meal)}
                    className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 shadow-md transition"
                  >
                    Order Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Total Section */}
      <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 border border-orange-100 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Weekly Total (including delivery)
        </h2>
        <p className="text-orange-600 text-3xl font-bold">₹{totalAmount}</p>
      </div>

      {/* Note */}
      <div className="text-center text-xs sm:text-sm text-gray-500 mt-10 max-w-lg mx-auto">
        <p>
          Note: Images shown are for visual representation only. Actual food
          will be similar in taste and portion, but presentation may vary.
        </p>
      </div>

      {/* 🔸 Subscription Plans Section (Revamped) */}
      {/* 🌟 Premium Subscription Plans Section */}
<div className="max-w-6xl mx-auto mt-16 text-center px-4">
  <h1 className="text-4xl font-extrabold text-orange-500 mb-3 tracking-wide">
    <u>Choose Your Plan</u>
  </h1>
  <p className="text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
    Homemade meals crafted with mom’s love ❤️ — choose a plan that fits your rhythm and
    save more compared to daily orders.
  </p>

  {/* 💡 Savings Highlight */}
  <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-2xl py-3 mb-10 shadow-sm">
    <p className="text-orange-600 font-medium text-sm">
      💡 Ordering daily costs more — subscribe & save up to <span className="font-bold">₹850</span>!
    </p>
  </div>

  {/* Subscription Cards */}
  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
    {/* 🌱 Starter Plan */}
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-md border border-orange-100 hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center text-center">
      <div className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full mb-3 shadow-sm">
        Best for Starters 🌱
      </div>
      <h3 className="text-xl font-semibold text-orange-600">Starter Plan</h3>
      <p className="text-sm text-gray-500 mb-4">1 Week • 6 Meals</p>
      <div className="mb-3">
        <span className="text-gray-400 line-through text-sm">₹1499</span>{" "}
        <span className="text-orange-500 font-bold text-2xl">₹1049</span>
      </div>
      <p className="text-green-600 text-xs font-medium mb-4">Save ₹450</p>

      <ul className="text-sm text-gray-600 mb-6 space-y-2 text-left">
        <li>✅ 6 Meals (Mon–Sat)</li>
        <li>✅ Free Delivery</li>
        <li>✅ WhatsApp Chat Support</li>
      </ul>

      <a
        href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20I’d%20love%20to%20subscribe%20to%20the%20Starter%20Plan.%20Please%20share%20details!"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-orange-500 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-orange-600 shadow-md transition-all duration-300"
      >
        Subscribe Now
      </a>
    </div>

    {/* 💛 Standard Plan */}
    <div className="bg-gradient-to-b from-orange-50 via-white to-orange-50 rounded-2xl border border-orange-200 shadow-md hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center text-center relative">
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
        💛 Most Popular
      </div>
      <h3 className="text-xl font-semibold text-orange-600 mt-3">Standard Plan</h3>
      <p className="text-sm text-gray-500 mb-4">2 Weeks • 12 Meals</p>
      <div className="mb-3">
        <span className="text-gray-400 line-through text-sm">₹2499</span>{" "}
        <span className="text-orange-500 font-bold text-2xl">₹1999</span>
      </div>
      <p className="text-green-600 text-xs font-medium mb-4">Save ₹500</p>

      <ul className="text-sm text-gray-700 mb-6 space-y-2 text-left">
        <li>✅ 12 Meals (Mon–Sat × 2 Weeks)</li>
        <li>✅ Free Sweet Dish Every Friday</li>
        <li>✅ Pause / Resume Anytime</li>
        <li>✅ Quick WhatsApp Support</li>
      </ul>

      <a
        href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20I’m%20interested%20in%20the%20Standard%20Plan.%20Please%20help%20me%20subscribe!"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-orange-500 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-orange-600 shadow-md transition-all duration-300"
      >
        Subscribe Now
      </a>
    </div>

    {/* 💼 Office Plan */}
    <div className="bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 text-white rounded-2xl p-8 flex flex-col items-center text-center shadow-xl border border-orange-300 transition-all duration-300 hover:shadow-orange-400/50 relative">
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white text-orange-500 text-xs px-3 py-1 rounded-full font-semibold shadow-md z-10">
        💼 Office Plan
      </div>
      <h3 className="text-xl font-bold mt-3 z-10">Office Plan</h3>
      <p className="text-orange-100 text-sm z-10">1 Week • Mon–Sat</p>

      <div className="mt-4 mb-3 z-10">
        <span className="text-orange-200 line-through text-sm">₹1049</span>{" "}
        <span className="text-white font-bold text-3xl">₹949</span>
      </div>
      <p className="text-green-100 text-xs font-medium mb-4 z-10">
        Save More in Groups 🎉
      </p>

      <ul className="text-sm text-orange-50 mb-6 space-y-2 text-left z-10">
        <li>✅ Group of 3–10 People</li>
        <li>✅ One Shared Delivery</li>
        <li>✅ WhatsApp Group Support</li>
        <li>✅ Free Friday Dessert</li>
      </ul>

      <a
        href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20we’d%20love%20to%20get%20the%20Office%20Plan%20for%20our%20team.%20Please%20share%20details!"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white text-orange-600 px-6 py-2 rounded-full font-semibold text-sm hover:bg-orange-100 shadow-md transition-all duration-300 z-10"
      >
        Get Office Plan
      </a>
    </div>

    {/* ⭐ Premium Plan */}
    <div className="bg-white/95 border border-yellow-200 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center text-center relative">
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
        ⭐ Premium Choice
      </div>
      <h3 className="text-xl font-semibold text-yellow-600 mt-3">Premium Plan</h3>
      <p className="text-sm text-gray-500 mb-4">1 Month • 24 Meals</p>

      <div className="mb-3">
        <span className="text-gray-400 line-through text-sm">₹4849</span>{" "}
        <span className="text-yellow-600 font-bold text-2xl">₹3999</span>
      </div>
      <p className="text-green-600 text-xs font-medium mb-4">Save ₹850</p>

      <ul className="text-sm text-gray-600 mb-6 space-y-2 text-left">
        <li>✅ 24 Meals (Mon–Sat | Full Month)</li>
        <li>✅ Free 2 Sunday Specials 🍛</li>
        <li>✅ Preferred Delivery Slot</li>
        <li>✅ Skip / Swap Dishes Anytime</li>
        <li>✅ Cancel Anytime</li>
      </ul>

      <a
        href="https://wa.me/919311877312?text=Hey%20Swadishh%20👋%2C%20I’d%20love%20to%20go%20for%20the%20Premium%20Plan.%20Please%20guide%20me%20with%20next%20steps!"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-yellow-500 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-yellow-600 shadow-md transition-all duration-300"
      >
        Subscribe Now
      </a>
    </div>
  </div>

  <p className="text-xs sm:text-sm text-gray-500 mt-10 max-w-lg mx-auto">
    💛 Every subscription includes free home delivery, verified ingredients, and
    mom-cooked love in every bite.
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
              Sorry! Our order window is open from <b>7 AM – 11 AM</b> every day.
              Please try again tomorrow morning 🌅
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

      {/* Image Preview Popup */}
      {imagePopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="relative bg-white rounded-2xl shadow-2xl p-2 max-w-3xl w-11/12">
            <button
              onClick={closeImagePopup}
              className="absolute top-3 right-3 text-gray-700 hover:text-orange-600 text-2xl font-bold"
            >
              ✕
            </button>
            <img
              src={imagePopup}
              alt="Meal Preview"
              className="rounded-xl max-h-[80vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
