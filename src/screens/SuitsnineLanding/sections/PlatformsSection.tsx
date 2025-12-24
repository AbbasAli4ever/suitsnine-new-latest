"use client";

import Image from "next/image";
import NumberFlow from "@number-flow/react";
import { useState, useEffect } from "react";
import { TextFade } from "@/components/animation/TextFade";

export  const PlatformsSection = () => {
  const values = [147, 250, 189, 312, 205];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % values.length);
    }, 2000); // Change every 2 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipped((prev) => !prev);
    }, 1000); // Flip colors every 500ms (disco effect)

    return () => clearInterval(interval);
  }, []);

  const logos = [
    "/1.png",
    "/2.png",
    "/3.png",
    "/4.png",
    "/5.png",
    "/6.png",
    "/7.png",
    "/8.png",
    "/9.png",
   "/1.png",
    "/2.png",
    "/3.png",
    "/4.png",
    "/5.png",
    "/6.png",
    "/7.png",
    "/8.png",
    "/9.png",
  ];

  // Number of columns for the grid (should match your Tailwind classes)
  const columns = 6;

  return (
    <section
      className=" w-full bg-white pb-7 sm:pb-0"
      
    >
      <div className="w-full max-w-[1440px] mx-auto py-5 sm:py-40 relative">
      {/* Background Image */}
      <div className="hidden sm:block sm:absolute top-0 left-0 w-full h-auto z-0">
        <Image
          src="/Rectangle-14.png"
          alt="Background"
          width={1920}
          height={400}
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      <div className="mx-auto backdrop-blur-[2px] text-center relative z-10">
        {/* Total Amount */}
        <div className="relative" data-aos="fade-up"
      data-aos-duration="1500">
          <h2 className="text-6xl md:text-[150px] font-semibold sm:font-bold ">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(180deg, #010e3b 50%, #9aa0b9 100%)'
              }}
            >
              $
            </span>
            <NumberFlow
              value={values[currentIndex]}
              format={{ notation: 'standard' }}
              style={{ color: '#010e3b' }}
            />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(180deg, #010e3b 50%, #9aa0b9 100%)'
              }}
            >
              M+
            </span>
          </h2>

          <p className="absolute -bottom-8 w-full left-1/2 transform -translate-x-1/2 text-gray-600 mt-3" >
            Funds recovered from the following list of platforms,<br className="hidden sm:block"/>
            We work with
          </p>
        </div>

        {/* Logo Grid - Mobile (2 columns, no animation) */}
        <div className="w-full h-auto mt-14 grid grid-cols-2 sm:hidden">
          {logos.map((logo, index) => {
            // Pattern: 1 white, 2 transparent, 2 white, 2 transparent...
            let isMobileWhite;
            if (index === 0) {
              isMobileWhite = true; // First one is white
            } else {
              const adjustedIndex = index - 1; // Shift by 1 after first item
              isMobileWhite = Math.floor(adjustedIndex / 2) % 2 === 1; // Alternate pairs
            }

            return (
              <div
                key={index}
                className={`py-8 px-14 flex items-center justify-center ${isMobileWhite ? "bg-white" : "bg-[#f0f3ff]"} border border-[#eeeffc]`}
              >
                <Image
                  src={logo}
                  alt="logo"
                  width={160}
                  height={36}
                  className="object-contain"
                />
              </div>
            );
          })}
        </div>

        {/* Logo Grid - Desktop and above (with animation) */}
        <div className="hidden sm:grid w-full h-auto mt-16 grid-cols-3 md:grid-cols-4 lg:grid-cols-6" data-aos="fade-up"
      data-aos-duration="1500">
          {logos.map((logo, index) => {
            const row = Math.floor(index / columns);
            const col = index % columns;
            const isWhite = (row + col) % 2 === 0; // Chessboard pattern

            // Flip colors based on isFlipped state
            const backgroundColor = (isWhite && !isFlipped) || (!isWhite && isFlipped)
              ? "bg-white"
              : "bg-[#F9FAFD]";

            return (
              <div
                key={index}
                className={`p-16 flex items-center justify-center ${backgroundColor} border border-[#eeeffc] transition-colors duration-500 ease-in-out`}

              >
                <Image
                  src={logo}
                  alt="logo"
                  width={160}
                  height={36}
                  className="object-contain"
                  data-aos="fade-up"
      data-aos-duration="1500"
                />
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
