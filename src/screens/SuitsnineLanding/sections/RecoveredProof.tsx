"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { Question } from "@/screens/Questions/Question";
import gsap from "gsap";
const RecoveredProof = () => {
  const [showQuestions, setShowQuestions] = useState(false);
  const questionsRef = useRef<HTMLDivElement>(null);
  const handleButtonClick = () => {
    setShowQuestions(true);

    // Wait for next frame to ensure DOM is updated
    requestAnimationFrame(() => {
      if (questionsRef.current) {
        // Set initial position (off-screen to the right)
        gsap.set(questionsRef.current, {
          x: "100%",
          opacity: 0,
        });

        // Animate slide in from right
        gsap.to(questionsRef.current, {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        });
      }
    });
  };
  const handleBackClick = () => {
    if (questionsRef.current) {
      // Animate slide out to the right
      gsap.to(questionsRef.current, {
        x: "100%",
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        onComplete: () => {
          setShowQuestions(false);
        },
      });
    }
  };
  return (
    <section className="w-full bg-white md:py-[100px] bg-[url('/background-proof.png')] py-[60px] h-auto bg-cover bg-center">
      <div className="max-w-[1140px] text-center mx-auto  px-4 lg:px-0">
        <div className="max-w-[728px] mx-auto">
          <div className=" text-center">
            {" "}
            <span className="text-[#EF962C] md:text-[16px] text-[14px] font-semibold bg-[#fef5ea] px-4 py-1 border-2 border-solid border-[#EF962C] rounded-[20px]">
              Proof of Results
            </span>
          </div>

          <div className="text-center mt-5">
            <h2 className="text-[36px] font-inter md:text-[54px] leading-[44px] font-bold text-[#00021D]">
              $15M+ Recovered.
            </h2>
            <h2
              className="lg:text-[56px] leading-[110%] text-[28px] font-bold italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
              style={{ fontFamily: '"Times New Roman", serif' }}
            >
              Here's The Proof.
            </h2>
          </div>

          <p className="mt-4 text-center max-w-[482px] leading-[140%] mx-auto font-inter text-[#364153] md:text-[18px] text-[16px] mb-6">
            Real cases. Real amounts. Real timelines. No cherry-picked
            highlights this is what we do every day.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-[48px] justify-items-center md:justify-items-stretch">
          {/* Card 1 */}
          <div className="w-fit" data-aos="fade-up-right">
            {" "}
            <div className="bg-[#F5F9FF] w-fit rounded-2xl p-3 md:py-8 md:px-6 shadow-sm">
              <img
                src="/proof-1.png"
                className="max-w-full h-auto"
                alt="proof-image"
              />
            </div>
            <div className="flex items-center flex-wrap justify-between mt-6">
              <div>
                <h4 className="md:text-lg text-sm font-inter mb-2 font-bold text-[#00021D]">
                  $75k Funding Hold Released
                </h4>
                <p className="text-[14px] text-start font-normal text-[#EF962C]">
                  Funds Returned Back
                </p>
              </div>

              <img
                src="/proof-paypal.png"
                alt="PayPal"
                className="max-w-full h-auto"
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-fit" data-aos="fade-up-left">
            <div className="bg-[#F5F9FF] w-fit rounded-2xl p-3 md:p-6 shadow-sm">
              <img
                src="/proof-2.png"
                className="max-w-full h-auto"
                alt="card-image"
              />
              {/* Bottom */}
            </div>
            <div className="flex items-center flex-wrap justify-between mt-6">
              <div>
                <h4 className="md:text-lg text-sm text-start font-inter mb-2 font-bold text-[#00021D]">
                  $135,000 Stripe Hold Released
                </h4>
                <p className="text-[14px] font-normal text-left text-[#EF962C]">
                  All Funds Returned
                </p>
              </div>

              <img
                src="/proof-strip.png"
                alt="Stripe"
                className="max-w-full h-auto"
              />
            </div>
          </div>
        </div>
        <div className="mt-[56px]">
          
            <Button
              variant="orange"
              size="xxl"
              icon="/buttonarrow.png"
              iconAlt="arrow"
              iconWidth={17}
              iconHeight={17}
               onClick={handleButtonClick}
            >
              Assess My Case Free in 30 Seconds
            </Button>
         
        </div>
      </div>
      {showQuestions && (
        <div
          ref={questionsRef}
          className="fixed inset-0 z-50 overflow-auto"
          style={{ willChange: "transform, opacity" }}
        >
          <Question onBack={handleBackClick} />
        </div>
      )}
    </section>
  );
};

export default RecoveredProof;
