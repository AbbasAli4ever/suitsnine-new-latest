"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Assess Your Case",
    desc: "Fill out our 30-second form. We immediately analyze your situation and determine recovery likelihood.",
  },
  {
    title: "Fix Compliance",
    desc: "We identify and resolve the exact issues that triggered the hold. This is what others miss.",
  },
  {
    title: "Legal Escalation",
    desc: "Our legal partners issue formal notices that platforms are legally obligated to respond to.",
  },
  {
    title: "Funds Released",
    desc: "We escalate through every channel until your funds are back in your account. Average 14-30 days.",
  },
];

// Positions designed at DESIGN_WIDTH × DESIGN_HEIGHT
const BASE_POSITIONS = [
  { x: -23, y: -272 },
  { x: 308.544, y: -170.129 }, //308.544px, -170.129px
  { x: 470.702, y: 78.554 },
  { hidden: true },
];
const BASE_LEFT_POSITIONS = [
  { x: -380.544, y: -140.129 },
  { x: -500.702, y: 78.554 },
];



const DESIGN_WIDTH = 1140;
const DESIGN_HEIGHT = 420;

interface Dims {
  w: number;
  h: number;
}

export default function CircularSlider() {
  const contentRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [dims, setDims] = useState<Dims>({ w: DESIGN_WIDTH, h: DESIGN_HEIGHT });
useLayoutEffect(() => {
  if (!contentRef.current) return;

  const tl = gsap.timeline();

  tl.to(contentRef.current, {
    opacity: 0,
    y: 20,
    duration: 0.25,
  }).to(contentRef.current, {
    opacity: 1,
    y: 0,
    duration: 0.4,
  });
}, [active]);
  /* ── Track container size ── */
  useLayoutEffect(() => {
    const read = () => {
      if (!containerRef.current) return;
      setDims({
        w: containerRef.current.offsetWidth,
        h: containerRef.current.offsetHeight,
      });
    };
    read();
    const ro = new ResizeObserver(read);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  /* ── GSAP scroll-pin ── */
  useLayoutEffect(() => {
    ScrollTrigger.normalizeScroll(true);
    const ctx = gsap.context(() => {
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=3000",
            scrub: true,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            snap: 1 / (steps.length - 1),
            onUpdate: (self) => {
              setActive(
                Math.min(
                  steps.length - 1,
                  Math.floor(self.progress * steps.length),
                ),
              );
            },
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const containerAspect = dims.w / dims.h;
  const imageAspect = DESIGN_WIDTH / DESIGN_HEIGHT;

  let imgW: number, imgH: number, scale: number;
  if (containerAspect >= imageAspect) {
    // Wider container → height-constrained
    imgH = dims.h;
    imgW = dims.h * imageAspect;
    scale = imgH / DESIGN_HEIGHT;
  } else {
    // Taller container → width-constrained
    imgW = dims.w;
    imgH = dims.w / imageAspect;
    scale = imgW / DESIGN_WIDTH;
  }

  // imgTop is always 0 because image is object-top (no vertical letterbox above)
  const imgTop = 0;

  // All anchors are relative to the top of the rendered image
  const stepAnchorTop = imgTop + imgH * 0.65;
  const contentAnchorTop = imgTop + imgH * 0.48;
  const paginationTop = imgTop + imgH * 0.87;
  const dotsTop = imgTop + imgH * 0.95;

  return (
    <section ref={sectionRef} className="w-full">
      <div className="h-screen bg-white overflow-hidden pt-[100px]  flex flex-col items-center">
        <div
          className="max-w-4xl mx-auto w-full px-6 pt-3 sm:pt-5 flex-shrink-0"
          data-aos="fade-up"
        >
          <div className="mb-1 sm:mb-2">
            <p className="text-[#EF962C] w-fit mx-auto text-[13px] md:text-[16px] font-semibold bg-[#fef5ea] px-4 py-1 border-2 border-[#EF962C] rounded-[20px]">
              Our Process
            </p>
          </div>

          <div className="text-center">
            <h2 className="text-[36px] sm:text-[39px] md:text-[44px] leading-tight font-bold text-[#00021D]">
              How We Release
            </h2>
            <h2
              className="text-[49px] sm:text-[49px] lg:text-[56px] leading-[110%] font-bold italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
              style={{ fontFamily: '"Times New Roman", serif' }}
            >
              Frozen Funds
            </h2>
          </div>

          <p className="mt-1 sm:mt-2 font-inter text-[#364153] text-center sm:text-[16px] md:text-[18px] mb-1 sm:mb-2">
            A proven 4-step process that works every time.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative flex-1 min-h-0 w-full max-w-[1140px] mx-auto overflow-hidden mt-[50px] md:mt-[100px] "
        >
          {/* Arc background — pinned to top */}
          <Image
            src="/Mask-group-2.png"
            alt="semicircle"
            fill
            className="object-contain object-top max-[540px]:hidden"
            priority
          />
          <Image
            src="/Group-mobile-bg-2.svg"
            alt="semicircle"
            fill
            className="object-contain object-top hidden max-[540px]:block"
            priority
          />
          <div
            className="pointer-events-none absolute bottom-0 z-30 left-0 w-full sm:block hidden"
            style={{
              height: 260,
              background:
                "linear-gradient(to top, #ffffff 0%, #ffffffcc 50%, transparent 100%)",
              top: imgH * 0.55,
            }}
          />
          {/* ── Centre content ── */}
          <div
            className="absolute left-1/2 w-full px-4 -translate-x-1/2 -translate-y-1/2  text-center max-[540px]:hidden"
            style={{ top: contentAnchorTop }}
            ref={contentRef}
          >
            <h2
              className="font-bold text-[24px] bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
              // style={{ fontSize: Math.max(13, Math.min(24, 24 * scale)) }}
            >
              {steps[active].title}
            </h2>
            <p
              className="text-[#364153] text-[18px] font-inter mt-1 mx-auto leading-[1.6]"
              style={{
                // fontSize: Math.max(11, Math.min(18, 18 * scale)),
                maxWidth: Math.min(453, imgW * 0.6),
              }}
            >
              {steps[active].desc}
            </p>
          </div>
          {/*For Mobile Adjustment */}
          <div
            className="absolute left-1/2 mobile w-full px-4 -translate-x-1/2 -translate-y-1/2  text-center max-[540px]:block hidden"
            style={{ bottom: "120px" }}
          >
            <h2
              className="font-bold text-[24px] bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
              // style={{ fontSize: Math.max(13, Math.min(24, 24 * scale)) }}
            >
              {steps[active].title}
            </h2>
            <p
              className="text-[#364153] font-inter mt-1 mx-auto leading-[1.6] md:text-[18px] text-[15px] max-w-[265px]"
              // style={{
              //   fontSize: Math.max(11, Math.min(18, 18 * scale)),
              //   maxWidth: Math.min(453, imgW * 0.6),
              // }}
            >
              {steps[active].desc}
            </p>
          </div>
          {/* ── Step dots ── */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ top: stepAnchorTop }}
          >
            {steps.map((_, i) => {
              let pos: { x: number; y: number } | { hidden: true };

              if (i === active) {
                pos = BASE_POSITIONS[0] as { x: number; y: number };
              } else if (i > active) {
                const idx = i - active;
                pos = (BASE_POSITIONS[idx] ?? BASE_POSITIONS[3]) as
                  | { x: number; y: number }
                  | { hidden: true };
              } else {
                const idx = active - i - 1;
                pos = (BASE_LEFT_POSITIONS[idx] ?? { hidden: true }) as
                  | { x: number; y: number }
                  | { hidden: true };
              }

              if ("hidden" in pos) {
                return (
                  <div
                    key={i}
                    className="absolute opacity-0 pointer-events-none"
                    style={{ width: 40, height: 40 }}
                  />
                );
              }

              return (
                <div
                  key={i}
                  className={`absolute rounded-md flex items-center justify-center text-[#00021D] transition-all duration-500 ${
                    i === active
                      ? "bg-[#EE952D] scale-110 text-white"
                      : "bg-white shadow-[0px_0px_1px_0px_#00000036,0px_0px_1px_0px_#00000021,0px_0px_1px_0px_#0000000A,0px_0px_1px_0px_#00000000]"
                  }`}
                  style={{
                    transform: `translate(${pos.x * scale}px, ${pos.y * scale}px)`,
                    width: "40px",
                    height: "40px",
                    fontSize: "20px",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              );
            })}
          </div>
          {/* ── Pagination ── */}
          <div
            className="absolute left-1/2 -translate-x-1/2  text-inter z-40 mt-3 whitespace-nowrap max-[540px]:hidden"
            style={{ top: paginationTop }}
          >
           <p className="text-[#00021D] text-sm">{String(active + 1).padStart(2, "0")} / 04</p> 
          </div>
           <div
            className="absolute left-1/2 -translate-x-1/2 text-[#00021D] text-sm z-40 whitespace-nowrap max-[540px]:block hidden"
            style={{ bottom: 100 }}
          >
            {String(active + 1).padStart(2, "0")} / 04
          </div>
          {/* ── Progress dots ── */}
          <div
            className="absolute left-1/2 -translate-x-1/2 mt-4 z-40 flex gap-2 max-[540px]:hidden"
            style={{ top: dotsTop }}
          >
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "bg-orange-500 w-6" : "bg-gray-300 w-2"
                }`}
              />
            ))}
          </div>
          <div
            className="absolute left-1/2 -translate-x-1/2 flex z-40 gap-2 max-[540px]:flex hidden"
            style={{ bottom: 130 }}
          >
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "bg-orange-500 w-6" : "bg-gray-300 w-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* ── Header: fixed height, never grows ── */}
    </section>
  );
}
