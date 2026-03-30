"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(ScrollTrigger);


const steps = [
  { title: "Assess Your Case", desc: "Fill out our 30-second form. We immediately analyze your situation and determine recovery likelihood." },
  { title: "Fix Compliance", desc: "We identify and resolve the exact issues that triggered the hold. This is what others miss." },
  { title: "Legal Escalation", desc: "Our legal partners issue formal notices that platforms are legally obligated to respond to." },
  { title: "Funds Released", desc: "We escalate through every channel until your funds are back in your account. Average 14-30 days." },
];

// ✅ EXACT FIGMA POSITIONS
const positions = [
  { x: 0, y: -269 },
  { x: 308.544, y: -140.129 },
  { x: 414.702, y: 78.554 },
  { hidden: true },
];

// LEFT side
const leftPositions = [
  { x: -338.544, y: -140.129 },
  { x: -451.702, y: 78.554 },
];

export default function CircularSlider() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    ScrollTrigger.normalizeScroll(true);
    const ctx = gsap.context(() => {
      gsap.to({}, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=3000",
        // end: `+=${steps.length * 600}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          snap: 1 / (steps.length - 1),
          onUpdate: (self) => {
            const step = Math.min(
              steps.length - 1,
              Math.floor(self.progress * steps.length)
            );
            setActive(step);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-screen bg-white overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-4">
          <p className="text-[#EF962C] w-fit mx-auto md:text-[16px] text-[14px] font-semibold bg-[#fef5ea] px-4 py-1 border-2 border-solid border-[#EF962C] rounded-[20px]">
            Our Process
          </p>
        </div>

        <div className="text-center">
          <h2 className="text-[25px] font-inter md:text-[44.25px] leading-[44px] font-bold text-[#00021D]">
            How We Release
          </h2>
          <h2
            className="lg:text-[56px] leading-[110%] text-[36px] font-bold italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
            style={{ fontFamily: '"Times New Roman", serif' }}
          >
            Frozen Funds
          </h2>
        </div>

        <p className="mt-4 font-inter text-[#364153] text-center text-[18px] mb-6">
          A proven 4-step process that works every time.
        </p>
      </div>

      <div className="relative w-full max-w-[1134px] h-[420px] mx-auto flex items-center justify-center">

        {/* Background */}
        <Image
          src="/Mask-group.png"
          alt="semicircle"
          fill
          className="object-contain"
          priority
        />

        {/* ✅ UPDATED GRADIENT (ONLY CHANGE) */}
        <div className="pointer-events-none absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-full h-[260px] bg-[linear-gradient(3.19deg,_#ffffffc3_67.19%,_rgba(255,255,255,0)_105.39%)]" />

        {/* Content */}
        <div className="absolute text-center top-1/2 -translate-y-1/2">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent">
            {steps[active].title}
          </h2>
          <p className="text-[#364153] text-[18px] leading-[32px] font-inter max-w-[453px] mt-2">
            {steps[active].desc}
          </p>
        </div>

        {/* Steps */}
        <div className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2 ">
          {steps.map((step, i) => {
            let pos;

            if (i === active) {
              pos = positions[0];
            } else if (i > active) {
              const index = i - active;
              pos = positions[index] || positions[3];
            } else {
              const index = active - i - 1;
              pos = leftPositions[index] || { hidden: true };
            }

            if ("hidden" in pos) {
              return (
                <div
                  key={i}
                  className="absolute w-10 h-10 opacity-0 pointer-events-none"
                />
              );
            }

            return (
              <div
                key={i}
                className={`absolute w-10 h-10 rounded-md flex items-center justify-center text-[#00021D] transition-all duration-500
                ${
                  i === active
                    ? "bg-[#EE952D] scale-110 text-white"
                    : "bg-white shadow-[0px_0px_1px_0px_#00000036,0px_0px_1px_0px_#00000021,0px_0px_1px_0px_#0000000A]"
                }`}
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px)`,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-sm text-gray-600">
          {String(active + 1).padStart(2, "0")} / 04
        </div>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300
              ${i === active ? "bg-orange-500 w-6" : "bg-gray-300 w-2"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}