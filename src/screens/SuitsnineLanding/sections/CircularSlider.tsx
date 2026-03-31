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
  { x: -16, y: -272 },
  { x: 308.544, y: -170.129 }, //308.544px, -170.129px
  { x: 492.702, y: 78.554 },
  { hidden: true },
];
const BASE_LEFT_POSITIONS = [
  { x: -380.544, y: -140.129 },
  { x: -536.702, y: 78.554 },
];

const DESIGN_WIDTH = 1140;
const DESIGN_HEIGHT = 420;

interface Dims {
  w: number;
  h: number;
}

export default function CircularSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [dims, setDims] = useState<Dims>({ w: DESIGN_WIDTH, h: DESIGN_HEIGHT });

  /* ── Track container size ── */
  useLayoutEffect(() => {
    ScrollTrigger.normalizeScroll(true);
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
    <section ref={sectionRef} className="w-100">
      <div className="h-screen bg-[#F5F9FF] sm:bg-white overflow-hidden pt-[100px] flex flex-col items-center">
        <div className="max-w-4xl mx-auto w-full px-6 pt-3 sm:pt-5 flex-shrink-0">
          <div className="mb-1 sm:mb-2">
            <p className="text-[#EF962C] w-fit mx-auto text-[13px] md:text-[16px] font-semibold bg-[#fef5ea] px-4 py-1 border-2 border-[#EF962C] rounded-[20px]">
              Our Process
            </p>
          </div>
          <div className="text-center">
            <h2 className="text-[22px] sm:text-[32px] md:text-[44px] leading-tight font-bold text-[#00021D]">
              How We Release
            </h2>
            <h2
              className="text-[28px] sm:text-[38px] lg:text-[56px] leading-[110%] font-bold italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
              style={{ fontFamily: '"Times New Roman", serif' }}
            >
              Frozen Funds
            </h2>
          </div>
          <p className="mt-1 sm:mt-2 font-inter text-[#364153] text-center text-[14px] sm:text-[16px] md:text-[18px] mb-1 sm:mb-2">
            A proven 4-step process that works every time.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full max-w-[1140px] mx-auto overflow-hidden mt-[50px] md:mt-[60px]"
          style={{ aspectRatio: `${DESIGN_WIDTH} / ${DESIGN_HEIGHT}`, minHeight: 220, maxHeight: "55vh" }}
        >
          {/* Arc background — pinned to top */}
          <Image
            src="/Mask-group-2.png"
            alt="semicircle"
            fill
            className="object-contain object-top "
            priority
          />
          {/* Desktop gradient — fades to white */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 w-full hidden sm:block"
            style={{
              height: 260,
              background: "linear-gradient(to top, #ffffff 0%, #ffffffcc 50%, transparent 100%)",
              top: imgH * 0.55,
            }}
          />
          {/* Mobile gradient — fades to the mobile bg colour */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 w-full block sm:hidden"
            style={{
              height: 260,
              background: "linear-gradient(to top, #F5F9FF 0%, #F5F9FFcc 50%, transparent 100%)",
              top: imgH * 0.55,
            }}
          />

          {/* ── Centre content ── */}
          <div
            className="absolute left-1/2 w-full px-4 -translate-x-1/2 -translate-y-1/2  text-center"
            style={{ top: contentAnchorTop }}
          >
            <h2
              className="font-bold bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
              style={{ fontSize: Math.max(13, Math.min(24, 24 * scale)) }}
            >
              {steps[active].title}
            </h2>
            <p
              className="text-[#364153] font-inter mt-1 mx-auto leading-[1.6]"
              style={{
                fontSize: Math.max(11, Math.min(18, 18 * scale)),
                maxWidth: Math.min(453, imgW * 0.6),
              }}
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

              const dotSize = Math.max(22, Math.min(40, 40 * scale));
              const fontSize = Math.max(8, Math.min(14, 14 * scale));

              if ("hidden" in pos) {
                return (
                  <div
                    key={i}
                    className="absolute opacity-0 pointer-events-none"
                    style={{ width: dotSize, height: dotSize }}
                  />
                );
              }

              return (
                <div
                  key={i}
                  className={`absolute rounded-md flex items-center justify-center text-[#00021D] transition-all duration-500 ${
                    i === active
                      ? "bg-[#EE952D] scale-110 text-white"
                      : "bg-white shadow-[0px_0px_4px_0px_#00000024]"
                  }`}
                  style={{
                    transform: `translate(${pos.x * scale}px, ${pos.y * scale}px)`,
                    width: dotSize,
                    height: dotSize,
                    fontSize,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              );
            })}
          </div>

          {/* ── Pagination ── */}
          <div
            className="absolute left-1/2 -translate-x-1/2 text-sm text-gray-600 whitespace-nowrap"
            style={{ top: paginationTop }}
          >
            {String(active + 1).padStart(2, "0")} / 04
          </div>

          {/* ── Progress dots ── */}
          <div
            className="absolute left-1/2 -translate-x-1/2 flex gap-2"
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
        </div>
      </div>
      {/* ── Header: fixed height, never grows ── */}
    </section>
  );
}