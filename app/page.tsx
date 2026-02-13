"use client";

import { useState } from "react";
import MessageSlide from "./components/MessageSlide";
import QuestionSlide from "./components/QuestionSlide";
import GifReactions from "./components/GifReactions";
import { valentineConfig } from "./config/messages";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = valentineConfig.slides.length + 1 + 1;

  const goToNextSlide = () => {
    setCurrentSlide((prev) => prev + 1);
  };

  const getSlideIndex = () => {
    let index = 0;

    for (let i = 0; i < valentineConfig.slides.length; i++) {
      if (currentSlide === index) {
        const slide = valentineConfig.slides[i];
        const isHeartButton = 'heartButtonText' in slide;
        const buttonText = isHeartButton
          ? (slide as any).heartButtonText
          : (slide as any).buttonText;

        return (
          <MessageSlide
            message={slide.message}
            buttonText={buttonText}
            onNext={goToNextSlide}
            isHeartButton={isHeartButton}
          />
        );
      }
      index++;
    }

    if (currentSlide === index) {
      return (
        <QuestionSlide
          questionText={valentineConfig.question.text}
          buttonText={valentineConfig.question.buttonText}
          onYesClick={goToNextSlide}
        />
      );
    }
    index++;

    return <GifReactions />;
  };

  return <main className="relative">{getSlideIndex()}</main>;
}
