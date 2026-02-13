"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

interface Message {
  id: number;
  title: string | null;
  text: string;
}

interface MessageModalProps {
  message: Message;
  onClose: () => void;
}

export default function MessageModal({ message, onClose }: MessageModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-purple-900/90 to-pink-900/90 backdrop-blur-md rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-2xl shadow-pink-500/30 border border-pink-500/20 relative"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-pink-200 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
        >
          <X size={24} />
        </button>

        {/* Modal content */}
        {message.title && (
          <h3 className="text-3xl md:text-4xl font-serif text-pink-100 mb-6">
            {message.title}
          </h3>
        )}
        <p className={`text-lg md:text-xl text-pink-200/90 leading-relaxed font-body ${!message.title ? 'mt-2' : ''}`}>
          {message.text}
        </p>

        {/* Decorative hearts */}
        <div className="absolute -top-2 -left-2 text-3xl">💕</div>
        <div className="absolute -bottom-2 -right-2 text-3xl">💕</div>
      </motion.div>
    </motion.div>
  );
}
