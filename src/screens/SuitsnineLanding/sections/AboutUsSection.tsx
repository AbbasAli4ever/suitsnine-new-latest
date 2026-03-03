"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextFade } from "@/components/animation/TextFade";

gsap.registerPlugin(ScrollTrigger);

export const AboutUsSection = () => {
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
  const paragraphs = [
    {
      ref: p1Ref,
      text: "At Suitsnine, we specialize in recovering, held, frozen, or delayed funds from major processors such as PayPal, Stripe, Checkout.com, Wise, Revolut, QuickBooks, Shopify, Airwallex, Mercury, Amazon, and more.",
      static: false,
    },
    {
      ref: p2Ref,
      text: "Your Reliable Partner in Payment Recovery & Risk Management",
      static: false,
    },
    {
      ref: p3Ref,
      text: "We unite legal, payment, and risk experts with leading platform partners to help businesses recover funds, resolve account issues, and secure reliable processing, delivering fast, effective solutions that keep operations running smoothly.",
      static: false,
    },
  ];

  let animatedWords: HTMLElement[] = [];

  paragraphs.forEach(({ ref, text, static: isStatic }) => {
    if (!ref.current) return;

    const words = text.split(" ");
    ref.current.innerHTML = words
      .map(
        (w) =>
          `<span class="word" style="color:${isStatic ? "#ffffff" : "#40527b"}">${w}</span>`
      )
      .join(" ");

    if (!isStatic) {
      const wordNodes = Array.from(
        ref.current.querySelectorAll(".word")
      ) as HTMLElement[];
      animatedWords.push(...wordNodes);
    }
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "center center",
      end: "+=4500",
      pin: true,
      scrub: 1,
    },
  });

  // Animate ONLY non-static text
  tl.to(animatedWords, {
    color: "#ffffff",
    duration: 1.5,
    stagger: 0.15,
    ease: "power1.inOut",
  });

  return () => ScrollTrigger.getAll().forEach((t) => t.kill());
}, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)] h-screen xl:h-[1200px]"
    >
      <div className="relative w-full max-w-[1440px] mx-auto h-screen xl:h-[1200px] flex items-center justify-center overflow-hidden">
      <div className="w-full h-full relative pb-0 sm:pb-[100px] ">
        <div
         id="aboutus"
          ref={contentRef}
          className="absolute inset-0 flex justify-center items-center py-[150px] px-4"
        >
          <div className="w-full max-w-[1140px] flex flex-col gap-0 sm:gap-6" data-aos="fade-up" data-aos-duration="1500">

            <TextFade direction="up">
              <h2 className="text-start text-[45px] sm:text-[54px] font-bold text-white">
                About Us
              </h2>
            </TextFade>
             <div className="w-full max-w-[1140px] flex flex-col gap-8 sm:gap-6">
            <p ref={p1Ref} className="font-sans font-normal text-[19px] sm:text-[28px] leading-0 sm:leading-[39px] text-[#40527b]"></p>
            <p ref={p2Ref} className="font-sans font-normal text-[19px] sm:text-[28px] leading-0 sm:leading-[39px] text-[#40527b]"></p>

            <p className="font-sans font-normal text-[19px] sm:text-[28px] leading-0 sm:leading-[39px] text-[#40527b]">
              <span ref={p3Ref}></span>
            </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
