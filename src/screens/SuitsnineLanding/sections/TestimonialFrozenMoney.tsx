import React from 'react'
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { TextFade } from "@/components/animation/TextFade";
import Link from "next/link";
const TestimonialFrozenMoney = () => {
  return (
    <section className='w-full bg-white'>
          <div className="flex w-full justify-center px-4 relative py-14 sm:py-0">
        <Card
          data-aos="fade-up"
          data-aos-duration="1500"
          className="w-full max-w-[1000px] rounded-[15px] relative sm:absolute bottom-auto sm:-bottom-[300px] z-auto sm:z-50 shadow-[0px_19px_41px_#66c4db1a,0px_75px_75px_#66c4db17,0px_169px_101px_#66c4db0d,0px_301px_120px_#66c4db03,0px_470px_131px_transparent] bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)] border-0"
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
                <h2 className="text-center text-[40.5px] leading-[110%] tracking-[-0.02em] font-bold text-white">
                  Your Money is Frozen <br /> Right Now.
                </h2>

                <p className="[font-family:'Inter',Helvetica] max-w-[638px] font-normal text-[#ffffff] text-sm sm:text-base md:text-[16.5px] text-center tracking-[0] leading-6 sm:leading-7 md:leading-[27px]">
                  One click tells you exactly where you stand — what happened,
                  what can be done, and how fast we can move. No commitment. No
                  upfront fee. Just a clear, honest answer in 30 seconds.
                </p>
              </div>
            </TextFade>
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
                iconWidth={34}
                iconHeight={34}
                className="border border-white"
                data-aos="fade-up"
                data-aos-duration="1500"
              >
                Get Your Free Case Analysis
              </Button>
            </Link>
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
    </section>
  )
}

export default TestimonialFrozenMoney