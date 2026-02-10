// components/RecoveryPartnerSection.js

'use client';

import { Button } from "@/components/ui/button";
import NumberFlow from '@number-flow/react';
import { useEffect, useState } from 'react';
import { TextFade } from '@/components/animation/TextFade';
import Image from 'next/image';
import Link from "next/link";

// The original scrolling numbers were complex for a static display,
// so we'll use the static numbers visible in the image.
const HAPPY_CUSTOMERS = 1000;
const SUCCESS_RATE = 90;

// Placeholder for the image source. Replace 'placeholder-image.jpg' with the actual path.
const IMAGE_SRC = "/Subtract.png"; 

export const RecoveryPartnerSection = () => {
  const [currentCustomerValue, setCurrentCustomerValue] = useState(0);
  const [currentRateValue, setCurrentRateValue] = useState(0);



  return (
    // Outer section container
    <section
      className="py-4 md:py-36 bg-white w-full"
      data-aos="fade-up"
      data-aos-duration="1500"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Main Grid: 1 column on small screens, 2 columns on large screens (lg) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">

          {/* --- LEFT COLUMN: Text and Stats --- */}
          <div className="flex flex-col gap-2 sm:gap-4 mt-10 order-1" data-aos="fade-right" data-aos-duration="1500">

            {/* Heading */}
            <TextFade direction="up">
              <div className="mb-4">
                <h2 className="text-4xl md:text-5xl font-semibold sm:font-extrabold text-black leading-[35px] sm:leading-tight">
                  We're Your
                  <br />
                  Trusted <span style={{ fontFamily: '"Times New Roman", serif' }} className="italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent">
            Recovery
          </span>
                  <br />
                  Partner
                </h2>
              </div>
            </TextFade>

            {/* Body Paragraph */}
            <TextFade direction="up">
              <p className="text-[#5c6573] w-full xl:w-[500px] text-md leading-tight sm:leading-relaxed">
                Recovering your hard-earned money shouldn&apos;t be a struggle.
                Whether it&apos;s Amazon, Stripe, PayPal, or other platforms, we
                specializ in getting your funds back quickly and efficiently.
                Our expert team fights disputes, chargebacks, and withheld
                payments so you don&apos;t have to.
              </p>
            </TextFade>

            {/* Stats Container (Flex for mobile, simple grid for desktop) */}
            <div className="flex flex-row gap-8 sm:gap-16">

              {/* Stat 1: Happy Customers */}
              <TextFade direction="up">
                <div className="flex flex-col gap-0 sm:gap-2">
                  <span className="text-4xl sm:text-5xl font-semibold sm:font-bold text-gray-900 tracking-tighter">
                    <NumberFlow
                        value={HAPPY_CUSTOMERS}
                      format={{ notation: 'compact' }}
                      trend={1}
                    />+
                  </span>
                  <p className="text-lg sm:text-xl font-normal sm:font-medium text-gray-900">
                    Happy Customers
                  </p>
                  {/* <p className="text-base text-gray-500">
                    In the first 30 days
                  </p> */}
                </div>
              </TextFade>

              {/* Stat 2: Success Rate */}
              <TextFade direction="up">
                <div className="flex flex-col gap-0 sm:gap-2">
                  <span className="text-4xl sm:text-5xl font-semibold sm:font-bold text-gray-900 tracking-tighter">
                    <NumberFlow
                     value={SUCCESS_RATE}
                      format={{ notation: 'compact' }}
                      trend={1}
                    />%
                  </span>
                  <p className="text-lg sm:text-xl font-normal sm:font-medium text-gray-900">
                    Success rate
                  </p>
                  {/* <p className="text-base text-gray-500">
                    In the first 30 days
                  </p> */}
                </div>
              </TextFade>
            </div>

            {/* Button (Hidden on the text side in the image, but kept for logical flow if stats are separated) */}
            {/* The button in the image is actually attached to the image section, so we remove it here. */}
          </div>

          {/* --- RIGHT COLUMN: Image and Button --- */}
          {/* Order-1 on large screens moves this to the right. */}
          <div className="flex flex-col items-center justify-center order-1 lg:order-2" data-aos="fade-left" data-aos-duration="1500">
            
            {/* Image Card Container */}
            <div className="relative w-full max-w-lg rounded-lg overflow-hidden">
              {/* Image with object-cover to maintain aspect ratio and fill the space */}
              <Image
                src={IMAGE_SRC}
                alt="Trusted Recovery Partner talking to a customer"
                width={550}
                height={550}
                className="w-full h-full object-contain rounded-lg"
                style={{ minWidth:"343px", minHeight: '400px', maxHeight: '550px' }}
                priority
              />
              
              {/* Button Overlay (Positioned based on image) */}
              <div className="absolute -bottom-1 sm:bottom-0 left-[33px] sm:left-[75px] transform -translate-x-1/4">
              <Link
                href="https://api.whatsapp.com/send?phone=447848102776"
                target="_blank"
                rel="noopener noreferrer"
              >
                    <Button
                variant="orange"
                size="xl"
                icon="/buttonarrow.png"
                iconAlt="arrow"
                iconWidth={24}
                iconHeight={24}
                className="scale-75 sm:scale-100"
              >
                Start Your Recovery
              </Button>
              </Link>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};