import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhatsAppFloat({ phone, message }) {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message || "")}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      title="WhatsApp"
      initial={{ opacity: 0, x: -30 }}
      animate={{ 
        opacity: 1, 
        x: 0,
        y: [0, -8, 0]
      }}
      transition={{
        opacity: { duration: 0.6 },
        x: { duration: 0.6 },
        y: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
      className="
        fixed bottom-6 left-6 z-50
        grid h-14 w-14 place-items-center
        rounded-full
        bg-[#0B1538]
        border border-[#C9A227]/60
        shadow-[0_12px_35px_rgba(0,0,0,0.35)]
        backdrop-blur-md
        transition-all duration-300
        hover:scale-110 hover:shadow-[0_18px_50px_rgba(0,0,0,0.45)]
      "
    >
      <FaWhatsapp className="h-7 w-7 text-[#25D366]" />
    </motion.a>
  );
}