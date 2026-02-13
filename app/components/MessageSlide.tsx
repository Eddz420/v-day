"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface MessageSlideProps {
  message: string;
  buttonText: string;
  onNext: () => void;
  isHeartButton?: boolean;
}

export default function MessageSlide({ message, buttonText, onNext, isHeartButton = false }: MessageSlideProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [showButton, setShowButton] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    setDisplayedText("");
    setShowButton(false);
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex <= message.length) {
        setDisplayedText(message.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowButton(true), 300);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [message]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"
      />

      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
            y: [0, -150],
          }}
          transition={{
            duration: 4,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute w-1.5 h-1.5 bg-pink-300 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-4xl mx-auto px-8 text-center"
      >
        <div className="mb-16 min-h-[200px] flex items-center justify-center">
          <div className="text-3xl md:text-5xl font-serif text-white/90 leading-relaxed text-center max-w-4xl">
            <span className="whitespace-pre-line">{displayedText}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-1 h-12 bg-pink-300 ml-1 align-bottom"
            />
          </div>
        </div>

        {showButton && (
          <>
            {isHeartButton ? (
              <motion.button
                initial={{ opacity: 0, scale: 0.3, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onNext}
                className="relative group cursor-pointer"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-9xl filter drop-shadow-[0_0_40px_rgba(236,72,153,1)]"
                >
                  {buttonText}
                </motion.div>

                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 blur-3xl bg-pink-500/40 rounded-full"
                />
              </motion.button>
            ) : (
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 60px rgba(236, 72, 153, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="relative px-12 py-5 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white text-xl font-semibold rounded-full shadow-[0_10px_40px_rgba(236,72,153,0.4)] overflow-hidden group backdrop-blur-sm border border-pink-300/20"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <motion.div
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                <span className="relative z-10 tracking-wide">{buttonText}</span>
              </motion.button>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
