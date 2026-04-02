"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";

export const FundsRecover = () => {
  const [isHovered, setIsHovered] = useState(false);

  const images = [
    { id: 1, src: "/image-615-2.png", width: 102, height: 28 },
    { id: 2, src: "/wise-619.png", width: 122, height: 28 },
    { id: 3, src: "/shopify-698.png", width: 89, height: 28 },
    { id: 4, src: "/payoneer-698.png", width: 141, height: 28 },
    { id: 5, src: "/stripe-698.png", width: 77, height: 28 },
    { id: 6, src: "/square.png", width: 98, height: 28 },
  ];

  // duplicate for seamless loop
  const loopImages = [...images, ...images];

  // motion value for smooth animation
  const x = useMotionValue(0);

  // speed control (px per ms)
  const speedFast = 0.06;
  const speedSlow = 0.015;

  // approximate loop width (adjust if needed)
  const loopWidth = 1200;

  useAnimationFrame((t, delta) => {
    const speed = isHovered ? speedSlow : speedFast;

   const current = x.get();
let next = current - speed * delta;

if (next <= -loopWidth) {
  next = 0;
}

x.set(next);
  });

  return (
    <section className="w-full bg-white py-6 overflow-hidden">
      <div className="max-w-[1207px] mx-auto px-4 xl:px-0">
        <div className="w-full flex flex-wrap justify-between items-center">
          
          {/* LEFT TEXT */}
          <div className="w-full lg:py-0 pb-5 lg:w-[21%]">
            <p className="text-base text-[#00021D]">
              Funds recover from the following list of platforms, We work with
            </p>
          </div>

          {/* RIGHT SLIDER */}
          <div
            className="w-full lg:w-[74.3%] relative overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Fade edges (premium look) */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent z-10" />

            <motion.div
              style={{ x }}
              className="flex gap-12 w-max items-center"
            >
              {loopImages.map((img, index) => (
                <div key={index} className="flex-shrink-0">
                  <Image
                    src={img.src}
                    alt="logo"
                    width={img.width}
                    height={img.height}
                    className="object-contain"
                  />
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};