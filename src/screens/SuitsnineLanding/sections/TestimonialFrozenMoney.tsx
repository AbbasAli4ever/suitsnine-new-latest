"use client"
import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { TextFade } from "@/components/animation/TextFade";
import Link from "next/link";
import { Question } from "@/screens/Questions/Question";
import gsap from "gsap";
const TestimonialFrozenMoney = () => {
  const [showQuestions, setShowQuestions] = useState(false);
 const questionsRef = useRef<HTMLDivElement | null>(null);
  const handleButtonClick = () => {
    setShowQuestions(true);
  
  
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
    <section className="w-full bg-white">
      <div className="flex w-full justify-center z-10 px-4 relative py-14 sm:py-0">
        <Card
          data-aos="fade-up"
          data-aos-duration="1500"
          className="w-full max-w-[1000px] rounded-[15px] z-auto sm:z-50 bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)] border-0"
        >
          <CardContent className="flex flex-col items-center gap-6 sm:gap-7 md:gap-8 lg:gap-9 xl:gap-9 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-[70px] py-8 sm:py-10 md:py-12 lg:py-14 xl:py-[50px]">
            <TextFade direction="up">
              <div
                className="flex flex-col items-center gap-3 sm:gap-4 md:gap-[18px] w-full"
                data-aos="fade-up"
                data-aos-duration="1500"
              >
                {/* <div className="flex flex-col sm:flex-row items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-center sm:text-left">
                  <span className="font-bold text-2xl sm:text-3xl md:text-[32px] lg:text-[36px] xl:text-[40.5px] tracking-[-0.33px] leading-tight sm:leading-[44.6px]">
                    Have a project in mind?{" "}
                  </span>
                  <span
                    style={{ fontFamily: '"Times New Roman", serif' }}
                    className="[font-family:'Times_New_Roman-BoldItalicMT',Helvetica] font-bold italic text-3xl sm:text-4xl md:text-[44px] lg:text-[50px] xl:text-[56px] tracking-[-0.63px] leading-tight sm:leading-[61.6px]"
                  >
                    Let&#39;s Talk
                  </span>
                </div> */}
                <h2 className="text-center text-[31px] md:text-[40.5px] leading-[110%] tracking-[-0.02em] font-bold text-white">
                  Your Money is Frozen <br /> Right Now.
                </h2>

                <p className="font-inter max-w-[638px] font-normal text-[#ffffff] text-sm sm:text-base md:text-[16.5px] text-center tracking-[0] leading-6 sm:leading-7 md:leading-[27px]">
                  One click tells you exactly where you stand — what happened,
                  what can be done, and how fast we can move. No commitment. No
                  upfront fee. Just a clear, honest answer in 30 seconds.
                </p>
              </div>
            </TextFade>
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
            <div>
              <p className="text-white flex flex-wrap items-center justify-center text-[12px] font-inter">
                <span className="inline-flex items-center me-[12px]">
                  <img
                    src="/CheckCircle.svg"
                    className="w-4 h-4 me-1"
                    alt="checkCircle"
                  />
                  Free
                </span>
                |
                <span className="inline-flex items-center mx-[12px]">
                  <img
                    src="/CheckCircle.svg"
                    className="w-4 h-4 me-1"
                    alt="checkCircle"
                  />
                  Takes 30 Seconds
                </span>
                |
                <span className="inline-flex items-center mx-[12px]">
                  <img
                    src="/CheckCircle.svg"
                    className="w-4 h-4 me-1"
                    alt="checkCircle"
                  />
                  No Commitment Required
                </span>
                |
                <span className="inline-flex items-center ms-[12px]">
                  <img
                    src="/CheckCircle.svg"
                    className="w-4 h-4 me-1"
                    alt="checkCircle"
                  />
                  No Recovery, No Fee
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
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

export default TestimonialFrozenMoney;
