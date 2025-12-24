"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextFade } from "@/components/animation/TextFade";
import { Button } from "@/components/ui/button";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export const AboutUsSection = () => {
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const videoElementRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useLayoutEffect(() => {
    const paragraphs = [
      { ref: p1Ref, text: "At Suitsnine, we specialize in recovering, held, frozen, or delayed funds from major processors such as PayPal, Stripe, Checkout.com, Wise, Revolut, QuickBooks, Shopify, Airwallex, Mercury, Amazon, and more." },
      { ref: p2Ref, text: "Your Reliable Partner in Payment Recovery & Risk Management" },
      { ref: p3Ref, text: "We unite legal, payment, and risk experts with leading platform partners to help businesses recover funds, resolve account issues, and secure reliable processing, delivering fast, effective solutions that keep operations running smoothly." },
    ];

    let allWords: HTMLElement[] = [];

    paragraphs.forEach(({ ref, text }) => {
      if (!ref.current) return;

      const words = text.split(" ");
      ref.current.innerHTML = words
        .map((w) => `<span class="word" style="color:#40527b">${w}</span>`)
        .join(" ");

      // FIX: Convert NodeListOf<Element> → HTMLElement[]
      const wordNodes = Array.from(
        ref.current.querySelectorAll(".word")
      ) as HTMLElement[];

      allWords.push(...wordNodes);
    });

    // PIN SECTION IN MIDDLE OF SCREEN
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "center center", // ✨ Pin in center of screen
        end: "+=4500", // Extended for smoother video animation
        pin: true,
        scrub: 1, // Adds slight smoothing to scrub
      },
    });

    // Step 1: Text color change animation
    tl.to(allWords, {
      color: "#ffffff",
      duration: 1.5,
      stagger: 0.15,
      ease: "power1.inOut",
    })
    // Step 2: Content slides up and video comes from bottom
    .to(contentRef.current, {
      y: "-100%",
      opacity: 0,
      duration: 2,
      ease: "power1.inOut",
    }, "+=0.5") // Increased delay after text animation
    .fromTo(videoRef.current,
      {
        y: "100%",
        opacity: 0,
      },
      {
        y: "0%",
        opacity: 1,
        duration: 2,
        ease: "power1.inOut",
      },
      "<" // Start at the same time as content sliding up
    );

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const togglePlayPause = () => {
    if (videoElementRef.current) {
      if (isPlaying) {
        videoElementRef.current.pause();
      } else {
        videoElementRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="aboutus"
      className="w-full bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)] h-screen xl:h-[1200px]"
    >
      <div className="relative w-full max-w-[1440px] mx-auto h-screen xl:h-[1200px] flex items-center justify-center overflow-hidden">
      <div className="w-full h-full relative pb-0 sm:pb-[100px] ">
        {/* Content that slides up */}
        <div
          ref={contentRef}
          className="absolute inset-0 flex justify-center items-center py-[150px] px-4"
        >
          <div className="w-full max-w-[1140px] flex flex-col gap-4 sm:gap-6" data-aos="fade-up" data-aos-duration="1500">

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

        {/* Video that comes from bottom */}
        <div
          ref={videoRef}
          className="absolute inset-0 flex flex-col gap-8 justify-center items-center px-4"
        >
          <div className="w-full max-w-[1140px] relative group">
            <video
              ref={videoElementRef}
              className="w-full h-auto rounded-xl sm:rounded-[50px] shadow-2xl"
              muted
              loop
              playsInline
            >
              <source src="/about.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Play/Pause Button */}
            <button
              onClick={togglePlayPause}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                         bg-black/50 hover:bg-black/70 text-white rounded-full p-6
                         transition-opacity duration-300 backdrop-blur-sm z-10"
              style={{ opacity: isPlaying ? 0 : 1 }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = isPlaying ? '0' : '1'}
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? (
                // Pause Icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-10 h-10"
                >
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                // Play Icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-10 h-10"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>
          <Link
  href="https://wa.me/447366162658"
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
          className="border-[1px] sm:border-2 border-white"
        >
          Let Us help You
        </Button>
        </Link>
        </div>
      </div>
      </div>
    </section>
  );
};
