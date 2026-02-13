"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Heart } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

interface QuestionSlideProps {
  questionText: string;
  buttonText: string;
  onYesClick: () => void;
}

export default function QuestionSlide({ questionText, buttonText, onYesClick }: QuestionSlideProps) {
  const playSound = useSound("/Duck_Quack_-_Sound_Effect_(HD).mp3");
  const [displayedText, setDisplayedText] = useState("");
  const [showButton, setShowButton] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 200, y: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [clickCount, setClickCount] = useState(0);
  const [isHiding, setIsHiding] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    setDisplayedText("");
    setShowButton(false);
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex <= questionText.length) {
        setDisplayedText(questionText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowButton(true), 500);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [questionText]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!noButtonRef.current || isHiding) return;

    const buttonRect = noButtonRef.current.getBoundingClientRect();
    const buttonCenterX = buttonRect.left + buttonRect.width / 2;
    const buttonCenterY = buttonRect.top + buttonRect.height / 2;

    const distance = Math.sqrt(
      Math.pow(mousePosition.x - buttonCenterX, 2) +
      Math.pow(mousePosition.y - buttonCenterY, 2)
    );

    if (distance < 120) {
      const randomAngle = Math.random() * Math.PI * 2;
      const randomDistance = 250 + Math.random() * 150;

      const newX = Math.cos(randomAngle) * randomDistance;
      const newY = Math.sin(randomAngle) * randomDistance;

      const maxX = window.innerWidth / 3;
      const maxY = window.innerHeight / 3;

      setNoButtonPosition({
        x: Math.max(-maxX, Math.min(maxX, newX)),
        y: Math.max(-maxY, Math.min(maxY, newY)),
      });
    }
  }, [mousePosition, isHiding]);

  const handleNoClick = () => {
    if (clickCount === 0) {
      setClickCount(1);
    } else if (clickCount === 1) {
      setIsHiding(true);
      setNoButtonPosition({ x: 0, y: 0 });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-rose-900 to-slate-900 relative overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-pink-500/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-rose-500/30 rounded-full blur-3xl"
      />

      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            y: [0, -200],
          }}
          transition={{
            duration: 5,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
        >
          <Heart className="w-3 h-3 text-pink-300 fill-pink-300" />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-4xl mx-auto px-8 text-center"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-16 min-h-[120px] flex items-center justify-center"
        >
          <div className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-pink-200 leading-tight text-center">
            <span>{displayedText}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-1 h-16 bg-pink-300 ml-1 align-bottom"
            />
          </div>
        </motion.div>

        <div className="relative flex items-center justify-center gap-8">
          {showButton && (
            <motion.button
              initial={{ opacity: 0, scale: 0.3, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.2
              }}
              whileHover={{
                scale: 1.1,
                rotate: [0, 2],
              }}
              whileTap={{ scale: 0.85 }}
              onClick={() => {
                playSound();
                onYesClick();
              }}
              className="relative group cursor-pointer z-20"
            >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -inset-8 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 rounded-full blur-3xl"
            />

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 rounded-full opacity-40"
              style={{
                background: "conic-gradient(from 0deg, transparent, #ec4899, transparent, #f43f5e, transparent)",
              }}
            />

            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.15,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
                className="absolute w-2 h-2 bg-pink-300 rounded-full"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: `rotate(${i * 30}deg) translateY(-100px)`,
                }}
              />
            ))}

            <div className="relative px-20 py-8 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 rounded-full shadow-[0_20px_80px_rgba(236,72,153,0.8)] border-4 border-pink-200/40 backdrop-blur-sm overflow-hidden">
              <motion.div
                animate={{
                  x: ["-200%", "200%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
              />

              <motion.div
                animate={{
                  background: [
                    "linear-gradient(to right, rgba(219, 39, 119, 0.3), rgba(225, 29, 72, 0.3))",
                    "linear-gradient(to right, rgba(225, 29, 72, 0.3), rgba(219, 39, 119, 0.3))",
                  ],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 group-hover:opacity-100 opacity-0 transition-opacity duration-300"
              />

              <motion.span
                className="relative z-10 text-4xl font-black text-white tracking-wider flex items-center gap-4"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(255,255,255,0.5)",
                    "0 0 40px rgba(255,255,255,0.8)",
                    "0 0 20px rgba(255,255,255,0.5)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Heart className="w-10 h-10 fill-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                </motion.div>
                {buttonText}
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                >
                  <Heart className="w-10 h-10 fill-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                </motion.div>
              </motion.span>
            </div>
          </motion.button>
          )}

          {showButton && !isHiding && (
            <motion.button
              ref={noButtonRef}
              initial={{ opacity: 0, scale: 0.3, x: 200, y: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: noButtonPosition.x,
                y: noButtonPosition.y,
              }}
              transition={{
                opacity: { duration: 0.3, delay: 0.4 },
                scale: { duration: 0.3, delay: 0.4 },
                x: { type: "spring", stiffness: 300, damping: 25 },
                y: { type: "spring", stiffness: 300, damping: 25 },
              }}
              onClick={handleNoClick}
              className="relative cursor-pointer z-10"
            >
              <div className="relative px-12 py-4 bg-gradient-to-r from-gray-600 via-gray-700 to-gray-600 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.5)] border-2 border-gray-400/30 backdrop-blur-sm">
                <span className="relative z-10 text-2xl font-bold text-white tracking-wide">
                  {clickCount === 0 ? "No" : "Please 🥺"}
                </span>
              </div>
            </motion.button>
          )}

          {showButton && isHiding && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
            >
              <motion.p
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-pink-200 text-lg font-medium"
              >
                (No button is hiding...)
              </motion.p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
