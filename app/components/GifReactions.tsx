"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import MessageModal from "./MessageModal";
import { Heart } from "lucide-react";
import { valentineConfig } from "../config/messages";

interface FloatingHeart {
  id: number;
  x: number;
  delay: number;
}

export default function GifReactions() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);

  useEffect(() => {
    const newHearts: FloatingHeart[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setHearts(newHearts);
  }, []);

  const orbitalPositions = [
    { angle: 0, radius: 280, delay: 0 },
    { angle: 51.43, radius: 280, delay: 0.1 },
    { angle: 102.86, radius: 280, delay: 0.2 },
    { angle: 154.29, radius: 280, delay: 0.3 },
    { angle: 205.71, radius: 280, delay: 0.4 },
    { angle: 257.14, radius: 280, delay: 0.5 },
    { angle: 308.57, radius: 280, delay: 0.6 },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-950 to-black relative overflow-hidden">
      {/* Enhanced animated glow effects */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-pink-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl"
      />

      {/* Floating hearts everywhere */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", opacity: 0, rotate: 0 }}
          animate={{
            y: "-110vh",
            opacity: [0, 1, 1, 0],
            rotate: 360,
          }}
          transition={{
            duration: 12 + Math.random() * 6,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute text-2xl md:text-4xl"
          style={{
            left: `${heart.x}%`,
            filter: "drop-shadow(0 0 10px rgba(236, 72, 153, 0.5))",
          }}
        >
          💕
        </motion.div>
      ))}

      <div className="relative z-10 w-full h-screen flex items-center justify-center">
        {/* Central large heart */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, type: "spring", bounce: 0.5 }}
          className="absolute flex items-center justify-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <Heart
              className="w-48 h-48 md:w-72 md:h-72 text-pink-500 fill-pink-500"
              style={{
                filter: "drop-shadow(0 0 40px rgba(236, 72, 153, 0.8))",
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="absolute inset-0 flex items-center justify-center"
              style={{ transform: "translateY(-8%)" }}
            >
              <motion.p
                animate={{
                  textShadow: [
                    "0 0 10px rgba(255,255,255,0.8)",
                    "0 0 20px rgba(255,255,255,1)",
                    "0 0 10px rgba(255,255,255,0.8)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-white font-bold text-center leading-snug mt-[-40px] whitespace-pre-line"
                style={{
                  fontSize: "clamp(0.9rem, 2.5vw, 1.5rem)",
                }}
              >
                {valentineConfig.centerHeartText}
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Orbiting GIFs around the heart */}
        {valentineConfig.gifMessages.map((message, index) => {
          const position = orbitalPositions[index];
          const angleRad = (position.angle * Math.PI) / 180;

          return (
            <motion.div
              key={message.id}
              initial={{
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: [
                  Math.cos(angleRad) * position.radius,
                  Math.cos(angleRad + Math.PI / 4) * (position.radius + 20),
                  Math.cos(angleRad + Math.PI / 2) * position.radius,
                  Math.cos(angleRad + (3 * Math.PI) / 4) * (position.radius + 20),
                  Math.cos(angleRad + Math.PI) * position.radius,
                  Math.cos(angleRad + (5 * Math.PI) / 4) * (position.radius + 20),
                  Math.cos(angleRad + (3 * Math.PI) / 2) * position.radius,
                  Math.cos(angleRad + (7 * Math.PI) / 4) * (position.radius + 20),
                  Math.cos(angleRad + 2 * Math.PI) * position.radius,
                ],
                y: [
                  Math.sin(angleRad) * position.radius,
                  Math.sin(angleRad + Math.PI / 4) * (position.radius + 20),
                  Math.sin(angleRad + Math.PI / 2) * position.radius,
                  Math.sin(angleRad + (3 * Math.PI) / 4) * (position.radius + 20),
                  Math.sin(angleRad + Math.PI) * position.radius,
                  Math.sin(angleRad + (5 * Math.PI) / 4) * (position.radius + 20),
                  Math.sin(angleRad + (3 * Math.PI) / 2) * position.radius,
                  Math.sin(angleRad + (7 * Math.PI) / 4) * (position.radius + 20),
                  Math.sin(angleRad + 2 * Math.PI) * position.radius,
                ],
                rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
              }}
              transition={{
                opacity: { duration: 0.5, delay: position.delay },
                scale: { duration: 0.5, delay: position.delay },
                x: { duration: 20, repeat: Infinity, ease: "linear" },
                y: { duration: 20, repeat: Infinity, ease: "linear" },
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              }}
              whileHover={{ scale: 1.3, rotate: 0, transition: { duration: 0.3 } }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedMessage(message.id)}
              className="absolute cursor-pointer"
            >
              <motion.div
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden shadow-2xl border-4 border-pink-400/50"
                style={{
                  boxShadow: "0 0 30px rgba(236, 72, 153, 0.4)",
                }}
              >
                {valentineConfig.gifUrls[index].endsWith('.mp4') ||
                 valentineConfig.gifUrls[index].endsWith('.webm') ||
                 valentineConfig.gifUrls[index].endsWith('.mov') ? (
                  <video
                    src={valentineConfig.gifUrls[index]}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={valentineConfig.gifUrls[index]}
                    alt={`Reaction ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
                <motion.div
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20"
                />
              </motion.div>
            </motion.div>
          );
        })}

      </div>

      {/* Message Modal */}
      {selectedMessage !== null && (
        <MessageModal
          message={valentineConfig.gifMessages.find((m) => m.id === selectedMessage)!}
          onClose={() => setSelectedMessage(null)}
        />
      )}
    </div>
  );
}
