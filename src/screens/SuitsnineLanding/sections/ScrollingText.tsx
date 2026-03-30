"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export function ScrollingText() {
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    ScrollTrigger.normalizeScroll(true);
    const paragraphs = [
      {
        ref: p1Ref,
        text: "Our team combines legal professionals, compliance specialists, and risk analysts each one chosen for one reason: they've done this before, and they know exactly how to win.",
        staticWords: 5,
      },
    ];

    let animatedWords: HTMLElement[] = [];

    paragraphs.forEach(({ ref, text, staticWords = 0 }) => {
      if (!ref.current) return;

      const words = text.split(" ");

      // 🧩 Build HTML with static + animated words
      ref.current.innerHTML = words
        .map((w, i) => {
          const isStatic = i < staticWords;
          return `<span class="word" style="color:${
            isStatic ? "#00021D" : "rgba(54, 65, 83, 0.5)"
          }">${w}</span>`;
        })
        .join(" ");

      // 🎯 Collect only animated words
      const wordNodes = Array.from(
        ref.current.querySelectorAll(".word")
      );

      wordNodes.forEach((word, i) => {
        if (i >= staticWords) {
          animatedWords.push(word as HTMLElement);
        }
      });
    });

    // 🎬 GSAP Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
        end: "+=50", // gives scroll space
        pin: true,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    // ✨ Animate remaining words
    tl.to(animatedWords, {
      color: "#00021D",
      duration: 2,
      stagger: 0.08,
      ease: "power1.inOut",
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white mb-[50px]">
      <div className="relative w-full mx-auto flex items-center justify-center">
        <div className="w-full relative">
          <div
            id="aboutus"
            className="absolute inset-0 flex justify-center items-center"
          >
            <div className="w-full flex flex-col mt-[32px] mb-[50px]">
              <div className="w-full flex flex-col gap-8 sm:gap-6">
                <p
                  ref={p1Ref}
                  className="font-sans text-[16px] md:text-[26px] lg:text-[32px] pt-[80px] pb-12 font-semibold leading-tight lg:leading-[36px]"
                ></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}