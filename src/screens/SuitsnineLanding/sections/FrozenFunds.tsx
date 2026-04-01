"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
const FrozenFunds = () => {
  const [isOpen, setIsOpen] = useState(false);
 

 
  return (
    <section className="w-full bg-[#00021D] py-[59px] lg:px-0 px-4">
      <div className="max-w-[996px] mx-auto">
        <div className="w-full text-center">
          {" "}
          <h1 className="text-[36px] md:text-[54px] text-[white] leading-[110%] font-bold">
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
          <div className="w-full border border-[#393B56] rounded-[16px]" data-aos="fade-up" data-aos-duration="700">
            <div
              className="relative w-full h-[320px] md:h-[420px] lg:h-[560px]"
              onClick={() => setIsOpen(true)}
            >
              <Image
                src="/video-image.png"
                alt="video thumbnail"
                fill
                className="object-cover rounded-t-[16px] cursor-pointer"
              />
            </div>
            {isOpen && (
              <div className="fixed inset-0 bg-black/100 flex items-center justify-center z-50">
                <div className="relative w-[90%] max-w-[900px] aspect-video">
                  <button
                    className="absolute top-2 right-2 text-white text-2xl z-10"
                    onClick={() => setIsOpen(false)}
                  >
                    ✕
                  </button>
                  <video
                    src="/frozen-funds-video.mp4" // replace with your video file
                    controls
                    autoPlay
                    className="w-full rounded-lg"
                  />
                </div>
              </div>
            )}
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
                  <Link
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="orange"
                      size="md"
                      icon="/buttonarrow.png"
                      iconAlt="arrow"
                      iconWidth={17}
                      iconHeight={17}
                    >
                      Check My case
                    </Button>
                  </Link>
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
    </section>
  );
};

export default FrozenFunds;
