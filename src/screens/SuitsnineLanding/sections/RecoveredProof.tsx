"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

const RecoveredProof = () => {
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
            <h2 className="text-[35px] font-inter md:text-[54px] leading-[44px] font-bold text-[#00021D]">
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
          <div className="w-fit">
            {" "}
            {/*<div className="bg-[#F5F9FF] rounded-2xl p-6 shadow-sm">
              <div className="bg-white rounded-xl">
                <p className="text-[7px]">
                  In light of this, we recommend the following immediate reserve
                  realignment:
                </p>
              </div>
            </div>
            <div className="flex items-center flex-wrap justify-between mt-6">
              <div>
                <h4 className="text-lg font-inter mb-2 font-bold text-[#00021D]">
                  $75k Funding Hold Released
                </h4>
                <p className="text-[14px] font-normal text-[#EF962C]">
                  Funds Returned Back
                </p>
              </div>

              <img
                src="/proof-paypal.png"
                alt="PayPal"
                className="max-w-full h-auto"
              />
            </div>*/}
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
          <div>
            <div className="bg-[#F5F9FF] w-fit rounded-2xl p-3 md:p-6 shadow-sm">
              {/* <div className="bg-white rounded-xl p-3">
                <h4 className="font-bold text-[18px] text-[#101828] font-inter">
                  On the way to your bank
                </h4>
                <div className="flex justify-between">
                  {" "}
                  <p className="text-[12px] font-inter text-[#1F0ABD] mt-1">
                    Payout expected to arrive by February 20, 2025
                  </p>{" "}
                  <p className="text-[10px] border border-[#D1D5DC] text-[#4A5565] px-3 py-1 rounded">
                    Pending
                  </p>
                </div>
                <div>
                  <p className="text-[#364153] text-[12px] mt-2">Total</p>
                </div>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <div className="border px-4 py-3 text-sm font-medium">
                    $135,000.00
                  </div>
                  <div className="mt-4 bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-800">
                      Looking for the status of a payout?
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Click on a payout to view its details and where it is in
                      the process.
                    </p>
                  </div>
                </div>
              </div> */}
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
            icon="/buttonarrow.png"
            iconAlt="arrow"
            iconWidth={18}
            iconHeight={18}
            className="border border-white"
            data-aos="fade-up"
            data-aos-duration="1500"
          >
            Assess My Case Free in 30 Seconds
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RecoveredProof;
