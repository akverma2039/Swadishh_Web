"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const momsData = [
  {
    name: "Nirupma’s Kitchen",
    tagline: "Simple meals, made with mom’s love ❤️",
    meals: [
      {
        day: "Monday",
        name: "Royal Rajma Retreat",
        desc: "Rajma curry, steamed rice, roti, jeera aaloo & salad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/7881cf7e-4b55-4062-bae7-f95f15f5dfe8_mqe1os.png",
        oldPrice: 159,
        newPrice: 139,
        rating: 4.2,
      },
      {
        day: "Tuesday",
        name: "The Shahi Bliss Thali",
        desc: "Shahi panner, roti, pulao & sweet dish",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914865/7979755d-29e2-4d6c-b521-f2b3182dd6eb_tkw1im.png",
        oldPrice: 179,
        newPrice: 159,
        rating: 4.4,
      },
      {
        day: "Wednesday",
        name: "The Dal Delight Thali",
        desc: "Dal tadka, aaloo gobhi, roti, rice & papad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/253c9088-2604-4382-a461-5c89d181ddca_gipz1w.png",
        oldPrice: 159,
        newPrice: 139,
        rating: 4.1,
      },
      {
        day: "Thursday",
        name: "The Kadhi Harmony Thali",
        desc: "Kadhi Pakora, Rice, Chapati, Tinda Veg, Achaar(pickle)",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/c8396c39-238a-48c3-b824-dba72da00220_wis1vr.png",
        oldPrice: 169,
        newPrice: 149,
        rating: 4.5,
      },
      {
        day: "Friday",
        name: "The South Soul Thali",
        desc: "Vegetable Sambhar, Idli, Rice, Coconut Chutney",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914861/36b7ebdd-28dc-4811-8725-f98b341eb1c6_zchtxt.png",
        oldPrice: 169,
        newPrice: 149,
        rating: 3.9,
      },
      {
        day: "Saturday",
        name: "The Makhani Magic Thali",
        desc: "Dal Makhani, Rice, Chapati, Aloo Palak & Salad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/27447ef8-75ac-4118-859e-fcbffa7369ac_yuiows.png",
        oldPrice: 179,
        newPrice: 159,
        rating: 3.5,
      },
    ],
  },
  {
    name: "Komal’s Rasoi",
    tagline: "Pure ghar ka khana, no compromise 🍛",
    meals: [
      {
        day: "Monday",
        name: "The Makhani Magic Thali",
        desc: "Dal Makhani, Rice, Chapati, Aloo Palak & Salad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/27447ef8-75ac-4118-859e-fcbffa7369ac_yuiows.png",
        oldPrice: 179,
        newPrice: 159,
        rating: 3.5,
      },
      {
        day: "Tuesday",
        name: "The Kadhai Royal Thali",
        desc: "Kadhai Paneer Masala, Chapati, Pulao, Sweet Dish",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914993/2cb3a21d-5f5e-4c21-bbd6-e7d0e6866737_upjzg7.png",
        oldPrice: 179,
        newPrice: 159,
        rating: 4.5,
      },
      {
        day: "Wednesday",
        name: "Royal Rajma Retreat",
        desc: "Rajma curry, steamed rice, roti, jeera aaloo & salad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/7881cf7e-4b55-4062-bae7-f95f15f5dfe8_mqe1os.png",
        oldPrice: 159,
        newPrice: 139,
        rating: 4.8,
      },
      {
        day: "Thursday",
        name: "The South Soul Thali",
        desc: "Vegetable Sambhar, Idli, Rice, Coconut Chutney",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914861/36b7ebdd-28dc-4811-8725-f98b341eb1c6_zchtxt.png",
        oldPrice: 169,
        newPrice: 149,
        rating: 4.8,
      },
      {
        day: "Friday",
        name: "The Dal Delight Thali",
        desc: "Dal tadka, aaloo gobhi, roti, rice & papad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/253c9088-2604-4382-a461-5c89d181ddca_gipz1w.png",
        oldPrice: 159,
        newPrice: 139,
        rating: 3.3,
      },
      {
        day: "Saturday",
        name: "The Kadhi Harmony Thali",
        desc: "Kadhi Pakora, Rice, Chapati, Tinda Veg, Achaar(pickle)",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/c8396c39-238a-48c3-b824-dba72da00220_wis1vr.png",
        oldPrice: 169,
        newPrice: 149,
        rating: 4.1,
      },
    ],
  },
  {
    name: "Jasveer’s Kitchen",
    tagline: "Wholesome food that feels like home 🧡",
    meals: [
      {
        day: "Monday",
        name: "The Shahi Bliss Thali",
        desc: "Shahi panner, roti, pulao & sweet dish",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914865/7979755d-29e2-4d6c-b521-f2b3182dd6eb_tkw1im.png",
        oldPrice: 179,
        newPrice: 159,
        rating: 4.1,
      },
      {
       day: "Tuesday",
        name: "Royal Rajma Retreat",
        desc: "Rajma curry, steamed rice, roti, jeera aaloo & salad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/7881cf7e-4b55-4062-bae7-f95f15f5dfe8_mqe1os.png",
        oldPrice: 159,
        newPrice: 139,
        rating: 4.8,
      },
      {
        day: "Wednesday",
        name: "The South Soul Thali",
        desc: "Vegetable Sambhar, Idli, Rice, Coconut Chutney",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914861/36b7ebdd-28dc-4811-8725-f98b341eb1c6_zchtxt.png",
        oldPrice: 169,
        newPrice: 149,
        rating: 4.4,
      },
      {
        day: "Thursday",
        name: "The Makhani Magic Thali",
        desc: "Dal Makhani, Rice, Chapati, Aloo Palak & Salad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914862/27447ef8-75ac-4118-859e-fcbffa7369ac_yuiows.png",
        oldPrice: 179,
        newPrice: 159,
        rating: 3.5,
      },
      {
        day: "Friday",
        name: "The Chole Charm Thali",
        desc: "White Chickpeas, Rice, Chapati, Tinda Veg & Pickle",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914962/a6dc9dce-4f04-4a4e-8140-539646f00e44_mrhvoz.png",
        oldPrice: 169,
        newPrice: 149,
        rating: 3.5,
      },
      {
        day: "Saturday",
        name: "The Navratan Nourish Thali",
        desc: "Navratan Dal, Rice, Chapati, Aloo Gobhi, Papad",
        image: "https://res.cloudinary.com/dms5iulca/image/upload/v1761914965/07264edb-44a5-488b-947e-9c6981dcabe2_c2hq2c.png",
        oldPrice: 159,
        newPrice: 139,
        rating: 3.9,
      },
      
    ],
  },
];

export default function MealsPage() {
  const [activeMom, setActiveMom] = useState(0);

  const handleOrder = (meal) => {
    const msg = `Hey Swadishh 👋\nI’d like to order *${meal.name}* (${meal.day}) from ${momsData[activeMom].name}.`;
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
          Discover homemade flavors made by loving moms in your city.
          Taste the comfort of home-cooked meals, delivered with love ❤️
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

      {/* Carousel Meals */}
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
                          fill={i < Math.round(meal.rating) ? "#facc15" : "none"}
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

        {/* Dots Navigation */}
        <div className="flex justify-center mt-3 gap-2">
          {momsData.map((_, i) => (
            <span
              key={i}
              className={`w-3 h-3 rounded-full ${
                activeMom === i ? "bg-orange-500" : "bg-orange-200"
              }`}
            ></span>
          ))}
        </div>
      </div>

      {/* Note */}
      <div className="text-center text-xs sm:text-sm text-gray-500 mt-10 max-w-lg mx-auto">
        <p>
          Note: Images shown are for visual representation only. Actual food will
          be similar in taste and portion, but presentation may vary.
        </p>
      </div>
    </div>
  );
}
