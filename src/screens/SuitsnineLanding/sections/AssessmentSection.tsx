"use client";

import { Button } from '@/components/ui/button';
import React, { useRef, useState } from 'react';
import { TextFade } from '@/components/animation/TextFade';
import { gsap } from 'gsap';
import { Question } from '@/screens/Questions/Question';

const AssessmentSection = () => {
  const [showQuestions, setShowQuestions] = useState(false);
  const questionsRef = useRef<HTMLDivElement>(null);

  const handleButtonClick = () => {
    setShowQuestions(true);

    // Wait for next frame to ensure DOM is updated
    requestAnimationFrame(() => {
      if (questionsRef.current) {
        // Set initial position (off-screen to the right)
        gsap.set(questionsRef.current, {
          x: '100%',
          opacity: 0,
        });

        // Animate slide in from right
        gsap.to(questionsRef.current, {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
        });
      }
    });
  };

  const handleBackClick = () => {
    if (questionsRef.current) {
      // Animate slide out to the right
      gsap.to(questionsRef.current, {
        x: '100%',
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        onComplete: () => {
          setShowQuestions(false);
        },
      });
    }
  };

  return (
    <>
      {/* Outer container for padding and light background color (matching the image's background) */}
      <section
        className="flex items-center max-w-[1440px] mt-0 sm:mt-14 mx-auto justify-center min-h-screen p-4 sm:p-8 bg-[#f0f3ff]"
        data-aos="fade-up"
        data-aos-duration="1500"
      >

        <div
          className="relative w-full max-w-[990px] p-8 py-36 sm:py-28 text-center text-white rounded-xl shadow-2xl bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)]"

        >

          {/* --- Title Section --- */}
          <TextFade direction="up">
            <div className="mb-4 sm:mb-2">
              <p style={{ fontFamily: '"Times New Roman", serif' }} className="text-3xl sm:text-5xl md:text-6xl italic font-serif font-bold mb-1">
                Instant Fund Release
              </p>

              {/* Main Title - Larger and Centered */}
              {/* 'text-5xl' for large screens, 'sm:text-6xl' for mobile, 'font-extrabold' for weight.
                The purple underline is simulated by the 'border-b-4' with a margin.
              */}
              <h1 style={{ fontFamily: '"Times New Roman", serif' }} className="text-3xl sm:text-5xl md:text-6xl font-bold italic pb-0 sm:pb-0 mx-auto inline-block bg-gradient-to-r from-[#c5bfec] to-[#9090f5] bg-clip-text text-transparent px-4">
                Assessment
              </h1>
            </div>

            {/* --- Subtext/Description --- */}
            <p className="text-base sm:text-lg w-full md:w-[400px] mx-auto mb-10 mt-0 sm:mt-4 px-2">
              Find out how your frozen money can be unlocked under 30 seconds.
            </p>
          </TextFade>


         <Button
            variant="orange"
            size="xl"
            icon="/buttonarrow.png"
            iconAlt="arrow"
            iconWidth={24}
            iconHeight={24}
            className="border border-white"
            onClick={handleButtonClick}
          >
            Assess Your Case
          </Button>

        </div>
      </section>

      {/* Questions Component with Slide Animation */}
      {showQuestions && (
        <div
          ref={questionsRef}
          className="fixed inset-0 z-50 overflow-auto"
          style={{ willChange: 'transform, opacity' }}
        >
          <Question onBack={handleBackClick} />
        </div>
      )}
    </>
  );
};

export default AssessmentSection;

// Note: Ensure Tailwind CSS is configured in your Next.js project.