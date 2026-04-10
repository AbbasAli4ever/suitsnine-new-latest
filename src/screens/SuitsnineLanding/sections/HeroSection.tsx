"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import NumberFlow from '@number-flow/react'
import { Question } from '@/screens/Questions/Question';
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const HeroSection = () => {
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const frame1Ref = useRef(null);
  const frame2Ref = useRef(null);
  const frame3Ref = useRef(null);
  const [showQuestions, setShowQuestions] = useState(false);
  const questionsRef = useRef<HTMLDivElement>(null);

const customers = 1000;
const successRate = 90;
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
  // GSAP animation
  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(headingRef.current, {
        y: -60,
        opacity: 0,
        duration: 1,
      })
        .from(
          subtextRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 1,
          },
          "-=0.6"
        )
        .from(
          frame1Ref.current,
          {
            y: 120,
            x: -80,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.5"
        )
        .from(
          frame2Ref.current,
          {
            y: 140,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.9"
        )
        .from(
          frame3Ref.current,
          {
            y: 120,
            x: 80,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.9"
        );
    });

    return () => ctx.revert();
  }, []);

  // Number animation - cycle through values every 2 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentCustomerIndex((prev) => (prev + 1) % customerValues.length);
  //     setCurrentSuccessIndex((prev) => (prev + 1) % successRateValues.length);
  //   }, 2000);

  //   return () => clearInterval(interval);
  // }, [customerValues.length, successRateValues.length]);

  return (
    <>
        <section className="w-full max-w-[1440px] mx-auto pb-4 pt-8 sm:pt-12 xl:pt-24 sm:pb-[60px] py-8 px-4 md:px-0 lg:px-5 xl:px-20 relative overflow-hidden">
      {/* Background dots image */}
      <Image
        src="/dots-bg.png"
        alt=""
        fill
        className="object-contain object-top pointer-events-none"
        style={{ zIndex: 0 }}
        priority
      />

      {/* Floating badges */}
      <img
        src="/wise-badge.png"
        alt="wise-badge"
        className="hidden md:block absolute left-[60px] xl:left-[120px] top-[280px] xl:top-[198px] w-28 rotate-[0deg] z-10"
      />
      <img
        src="/stripe.svg"
        alt="stripe-badge"
        className="hidden md:block absolute right-16 lg:right-32 top-20 xl:top-16 w-30 z-10"
      />

      {/* Tag */}
      <div className="flex justify-center relative z-10">
        <span className="px-4 sm:px-16 py-1.5 rounded-full bg-[#E7EAFE] text-[#00153D] text-sm font-medium">
          Strategic Recovery For Held Payments
        </span>
      </div>

      {/* Heading */}
      <h1
        ref={headingRef}
        className="text-center mt-6 text-5xl md:text-[72px] font-bold text-[#0D0D0D] leading-[50px] sm:leading-[70px] relative z-10"
      >
        Release your <br />
        <span
          className="italic  text-6xl sm:text-[72px] leading-[50px] sm:leading-[80px] font-['Libre_Caslon_Text'] text-[#0B1F8F]"
        >
          funds {" "}
        </span>
        Fast

      </h1>

      {/* Subtext */}
      <p
        ref={subtextRef}
        className="mt-4 text-center font-inter leading-normal lg:tracking-[-0.36px] tracking-[-0.4px] text-[#4B4B4B] lg:text-2xl text-[20px] md:text-[18px] max-w-[280px] sm:max-w-xl mx-auto relative z-10 font"
      >
        Money stuck with a <br className="block sm:hidden" />payment processor? <br />
        We get it back, guaranteed, or you pay nothing
      </p>

      {/* Stats + Button */}
      <div className="flex flex-col lg:flex-row justify-center items-center mr-0 xl:mr-12 gap-2 sm:gap-6 xl:gap-12 ml-0 xl:ml-10 mt-6 sm:mt-8 relative z-10">
        <div className="hidden lg:flex text-center items-center gap-2">
          {/* Three overlapping avatars */}
          <div className="flex items-center -space-x-3">
            <Image
              src="/person.jpg"
              alt=""
              width={40}
              height={40}
              className="rounded-full border border-white object-cover z-0"
            />
            <Image
              src="/u1.svg"
              alt=""
              width={40}
              height={40}
              className="rounded-full border border-white object-cover -z-1"
            />
            <Image
              src="/u5.svg"
              alt=""
              width={40}
              height={40}
              className="rounded-full border border-white object-cover -z-10"
            />
          </div>
          <div>
            <h3 className="text-2xl font-medium tracking-0">
              <NumberFlow value={customers}/>+
            </h3>
            <p className="text-gray-600 text-[10px]">Happy Customers</p>
          </div>
        </div>

       <div className="flex flex-col md:flex-row justify-center items-center gap-2 sm:gap-6">
          <button
           onClick={handleButtonClick}
          className="relative p-[2px] rounded-[99px] bg-[linear-gradient(90deg,#1F2C8F,#EE952D)] hover:opacity-90 transition-opacity cursor-pointer">
            <span className="block rounded-[99px] bg-[#f0f3ff] px-[32px] py-[14px] lg:w-full min-w-[240px] text-black font-semibold text-sm sm:text-base font-inter whitespace-nowrap">
              Assess Your Case
            </span>
          </button>

   

        <Link 
          href="https://api.whatsapp.com/send?phone=447848102776"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="orange"
            size="lg"
            icon="/buttonarrow.png"
            iconAlt="arrow"
            iconWidth={24}
            iconHeight={24}
          >
            Begin Recovery
          </Button>
        </Link>
        </div>

        

        <div className="flex flex-row gap-8">
          <div className="lg:hidden flex flex-col-reverse sm:flex-row text-center items-center gap-1 sm:gap-2">
            {/* Three overlapping avatars */}
            <div className="flex items-center -space-x-3">
              <Image
                src="/person.jpg"
                alt=""
                width={40}
                height={40}
                className="rounded-full border border-white object-cover z-0"
              />
              <Image
                src="/u1.svg"
                alt=""
                width={40}
                height={40}
                className="rounded-full border border-white object-cover -z-1"
              />
              <Image
                src="/u5.svg"
                alt=""
                width={40}
                height={40}
                className="rounded-full border border-white object-cover -z-10"
              />
            </div>
            <div>
              <h3 className="text-3xl sm:text-2xl font-medium tracking-0">
                <NumberFlow value={customers}/>+
              </h3>
              <p className="text-gray-600 text-[16px]">Happy Customers</p>
            </div>
          </div>
          <div className="flex flex-col-reverse sm:flex-row text-center items-center gap-1 sm:gap-2">
            <Image
              src="/icons1.png"
              alt=""
              width={50}
              height={50}
              className="object-contain w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] "
            />
            <div>
              <h3 className="text-3xl sm:text-2xl font-medium tracking-0 ">
                <NumberFlow value={successRate} />%
              </h3>
              <p className="text-gray-600 text-[16px] sm:text-[10px]">Success rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom frames */}
      <div className="flex justify-center items-start h-[300px] md:h-[400px] mt-0 sm:mt-[50px] ml-0 relative w-full z-10 overflow-visible sm:overflow-hidden">
        <div ref={frame1Ref} className="flex absolute top-3 md:top-7 -left-[235px] md:-left-[100px] lg:left-[30px] xl:left-[150px]">
          <Image
            src="/Hero1.png"
            alt="frame2"
            width={280}
            height={300}
            className="object-contain w-[250px] sm:w-[280px] h-auto rounded-2xl rotate-[7deg] sm:rotate-12 shadow-2xl"
          />
        </div>

        <div ref={frame2Ref} className="flex absolute top-[30px] md:top-[58px] left-1/2 translate-x-[-50%] w-[250px] sm:w-[280px]">
          <Image
            src="/Hero2.png"
            alt="frame2"
            width={280}
            height={300}
            className="object-contain w-[250px] sm:w-[280px] h-auto rounded-2xl shadow-none"
          />
        </div>

        <div ref={frame3Ref} className="flex absolute top-3 md:top-7 -right-[235px] md:-right-[100px] lg:right-[30px] xl:right-[150px]">
          <Image
            src="/Hero3.png"
            alt="frame2"
            width={280}
            height={300}
            className="object-contain w-[250px] sm:w-[280px] h-auto rounded-2xl -rotate-[7deg] sm:-rotate-12 shadow-2xl"
          />
        </div>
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
