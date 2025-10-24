"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-gradient-to-tr from-orange-500 to-orange-600 text-white pt-10 pb-6 mt-10"
    >
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold font-sans">Swadishh</h2>
          <p className="mt-2 text-sm opacity-80 font-sans">
            Ghar ka swaad, maa ka pyaar — Homemade food, delivered fresh from
            our kitchens to your heart.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-semibold mb-3 font-sans">Quick Links</h3>
          <ul className="space-y-2 text-sm font-sans">
            <li>
              <Link href="/terms" className="hover:underline">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:underline">
                Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className="hover:underline">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-semibold mb-3 font-sans">Contact Us</h3>
          <ul className="space-y-2 text-sm font-sans">
            <li className="flex items-center gap-2"><Phone size={16} /> +91 93118 77312</li>
            <li className="flex items-center gap-2"><Mail size={16} /> support@swadishh.com</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> DLF Building, Cyber City Phase-5, Gurugram, Haryana 122016</li>
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-semibold mb-3 font-sans">Follow Us</h3>
          <div className="flex gap-4">
            <motion.a whileHover={{ scale: 1.2 }} href="https://www.facebook.com/swadishhfoods">
              <FaFacebook />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2 }} href="https://www.instagram.com/swadishhfoods/">
              <FaInstagram />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2 }} href="https://www.linkedin.com/company/swadishh">
              <FaLinkedin />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        viewport={{ once: true }}
        className="border-t border-white/20 mt-8 pt-4 text-center text-sm opacity-80"
      >
        © {new Date().getFullYear()} Swadishh. All rights reserved.
      </motion.div>
    </motion.footer>
  );
}
