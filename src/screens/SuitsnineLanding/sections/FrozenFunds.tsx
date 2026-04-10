"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Question } from '@/screens/Questions/Question';
import gsap from "gsap";
import React, { useRef, useState } from "react";
const FrozenFunds = () => {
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
    <section className="w-full bg-[#00021D] py-[59px] lg:px-0 px-4">
      <div className="max-w-[996px] mx-auto">
        <div className="w-full text-center">
          {" "}
          <h1 className="text-[36px] md:text-[54px] mb-0 xl:mb-1 text-[white] leading-[110%] font-bold">
            How We Release <br />
            <span
              style={{ fontFamily: '"Times New Roman", serif' }}
              className="italic text-[#EE952D] tracking-[-0.02em] align-middle"
            >
              Frozen Funds
            </span>
          </h1>
          <p className="max-w-[475px] text-[18px] font-normal mx-auto text-white lg:px-0 px-3">
            Your money is sitting in someone else's account right now. And
            they're not in a rush to give it back.
          </p>
        </div>
        <div className="mt-[48px]">
          <div
            className="w-full border border-[#393B56] rounded-[16px]"
            data-aos="fade-up"
            data-aos-duration="700"
          >
            <div
              className="relative w-full h-[320px] md:h-[420px] lg:h-[559px] overflow-hidden"
             
            >
              <video
                src="/frozen-funds-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bottom Content bg-gradient-to-t from-black/90 to-transparent*/}
            <div className="w-full bg-[#04050d] rounded-b-[16px] p-[24px]">
              {/* Text */}
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="text-white font-semibold text-2xl md:text-[32px]">
                    How We Release Frozen Funds
                  </h2>
                  <p className="text-gray-300 text-sm md:text-[16px] mt-[12px]">
                    See the exact 4-step process that has recovered $15M+ for
                    1,000+ businesses
                  </p>
                </div>

                {/* Button */}
                <div className="mt-4 lg:mt-0">
                
                    <Button
                      variant="orange"
                      size="md"
                      icon="/buttonarrow.png"
                      iconAlt="arrow"
                      iconWidth={17}
                      iconHeight={17}
                      onClick={handleButtonClick}
                    >
                      Check My case
                    </Button>
                  
                  {/* <Button
                    variant="orange"
                    icon="/buttonarrow.png"
                    iconAlt="arrow"
                    iconWidth={18}
                    iconHeight={18}
                    className="border border-white"
                    data-aos="fade-up"
                    data-aos-duration="1500"
                  >
                    Check My Case
                  </Button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showQuestions && (
                  <div
                    ref={questionsRef}
                    className="fixed inset-0 z-50 overflow-auto"
                    style={{ willChange: 'transform, opacity' }}
                  >
                    <Question onBack={handleBackClick} />
                  </div>
                )}
    </section>
  );
};

export default FrozenFunds;
