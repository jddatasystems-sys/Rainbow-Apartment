// src/components/Footer.jsx
import React from "react";
import { Mail, Phone, Facebook, Instagram, Linkedin, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 backdrop-blur-md bg-white/10 shadow-inner">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3"
      >
        {/* Brand Section */}
        <div>
          <div className="text-lg font-semibold tracking-wider text-brandGold">
            NOVANEST PROPERTIES
          </div>

          <p className="mt-3 text-sm text-brandGold leading-relaxed">
            Luxury living with premium amenities and breathtaking city views.
          </p>

          <p className="mt-6 text-xs text-brandGold">
            © {new Date().getFullYear()} NovaNest Properties. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <div className="text-sm font-semibold text-brandGold tracking-wide">
            Quick Links
          </div>

          <div className="mt-4 flex flex-col gap-3 text-sm">
            {["/", "/about", "/gallery", "/apartments", "/inquiries"].map((path, index) => {
              const labels = ["Home", "About", "Gallery", "Apartments", "Inquiries"];
              return (
                <motion.div
                  key={path}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    to={path}
                    className="relative text-brandGold transition duration-300 hover:drop-shadow-md"
                  >
                    {labels[index]}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <div className="text-sm font-semibold text-brandGold tracking-wide">
            Contact
          </div>

          <div className="mt-4 space-y-4 text-sm">
            {/* Phone */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="tel:+94774406555"
              className="flex items-center gap-3 text-brandGold transition duration-300"
            >
              <Phone size={18} />
              <span>0774406555</span>
            </motion.a>

             <motion.a
              whileHover={{ scale: 1.05 }}
              href="tel:0117526555"
              className="flex items-center gap-3 text-brandGold transition duration-300"
            >
              <PhoneCall size={18} />
              <span>0117526555</span>
            </motion.a>

            {/* Email */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="mailto:info@nnpsl.com"
              className="flex items-center gap-3 text-brandGold transition duration-300"
            >
              <Mail size={18} />
              <span>info@nnpsl.com</span>
            </motion.a>

            {/* Social Media Links */}
            <div className="mt-4 flex items-center gap-10">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://www.facebook.com/share/17svz2Tmyr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brandGold"
              >
                <Facebook size={20} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://www.instagram.com/novaNestSL"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brandGold"
              >
                <Instagram size={20} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://www.linkedin.com/company/nnpsl/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brandGold"
              >
                <Linkedin size={20} />
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}