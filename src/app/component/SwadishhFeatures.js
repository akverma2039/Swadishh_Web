"use client";
import { motion } from "framer-motion";
import { FaUtensils, FaTruck, FaLeaf, FaHeadset } from "react-icons/fa";

export default function SwadishhFeatures() {
  const features = [
    {
      icon: <FaUtensils size={28} />,
      title: "Ghar Ka Swaad",
      description: "Authentic homemade meals prepared with love by local moms.",
    },
    {
      icon: <FaLeaf size={28} />,
      title: "Fresh & Healthy",
      description: "Only fresh ingredients, no preservatives, full of nutrition.",
    },
    {
      icon: <FaTruck size={28} />,
      title: "Fast Delivery",
      description: "Hot and fresh meals delivered right to your doorstep.",
    },
    {
      icon: <FaHeadset size={28} />,
      title: "Friendly Support",
      description: "We’re here to help you anytime, with a smile.",
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center">
            <motion.div
              className="bg-orange-500 text-white w-14 h-14 flex items-center justify-center rounded-full mb-4"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 15,
                delay: index * 0.2, // stagger animation
              }}
            >
              {feature.icon}
            </motion.div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
