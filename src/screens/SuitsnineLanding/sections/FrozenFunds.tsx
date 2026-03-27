"use client";
import Image from "next/image";
import React, { useState } from "react";

const FrozenFunds = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className="w-full bg-[#00021D] py-[59px] lg:px-0 px-4">
      <div className="max-w-[996px] mx-auto">
        <div className="w-full text-center">
          {" "}
          <h1 className="text-[35px] md:text-[54px] text-[white] leading-[110%] font-bold">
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
          <div className="w-full border border-[#393B56] rounded-[16px]">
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
                  <button className="bg-[#EE952D] hover:bg-[#d67f1f] text-white text-[12px] px-6 py-3 rounded-full font-medium flex items-center gap-2">
                    Check My Case
                    <span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="0.357143"
                          y="0.357143"
                          width="16.4286"
                          height="16.4286"
                          rx="8.21429"
                          fill="#EE952D"
                        />
                        <rect
                          x="0.357143"
                          y="0.357143"
                          width="16.4286"
                          height="16.4286"
                          rx="8.21429"
                          stroke="white"
                          stroke-width="0.714286"
                        />
                        <mask
                          id="mask0_1215_529"
                          style={{ maskType: "alpha" }}
                          maskUnits="userSpaceOnUse"
                          x="2"
                          y="2"
                          width="13"
                          height="13"
                        >
                          <rect
                            x="2.85938"
                            y="2.85712"
                            width="11.4286"
                            height="11.4286"
                            fill="#D9D9D9"
                          />
                        </mask>
                        <g mask="url(#mask0_1215_529)">
                          <path
                            d="M10.856 6.89281L6.0465 11.7023C5.9592 11.7896 5.86 11.8313 5.74888 11.8273C5.63777 11.8234 5.53857 11.7777 5.45126 11.6904C5.36396 11.6031 5.32031 11.5019 5.32031 11.3869C5.32031 11.2718 5.36396 11.1706 5.45126 11.0833L10.2489 6.28567H7.85496C7.73384 6.28567 7.6323 6.24484 7.55031 6.16317C7.46841 6.0815 7.42746 5.98031 7.42746 5.8596C7.42746 5.73889 7.46849 5.63686 7.55055 5.55353C7.63261 5.47019 7.73432 5.42853 7.85567 5.42853H11.2811C11.4025 5.42853 11.5048 5.46956 11.5882 5.55162C11.6715 5.63369 11.7132 5.73539 11.7132 5.85674V9.28222C11.7132 9.40357 11.6723 9.50591 11.5907 9.58924C11.509 9.67258 11.4078 9.71424 11.2871 9.71424C11.1664 9.71424 11.0644 9.67329 10.981 9.59138C10.8977 9.5094 10.856 9.40785 10.856 9.28674V6.89281Z"
                            fill="white"
                          />
                        </g>
                      </svg>
                    </span>
                  </button>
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
