"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextFade } from "@/components/animation/TextFade";
import { image } from "framer-motion/client";

gsap.registerPlugin(ScrollTrigger);
const processSteps = [
  {
    title: "Intake & Authorization",
    description:
      "Complete a brief intake form and sign a Power of Attorney, allowing our legal team to act on your behalf and begin the process immediately.",
    image: "/tick.png",
  },
  {
    title: "Compliance First",
    description:
      "We bring your account into full compliance with platform guidelines by applying proven best practices, including post-purchase chargeback protection, risk mitigation flows, and overall account optimization.",
    image: "/step-2.png",
  },
  {
    title: "Risk Assessment & Legal Notice",
    description:
      "Our team conducts a detailed risk assessment, after which our legal partner prepares and sends a formal legal notice to initiate your case.",
    image: "/step-3.png",
  },
  {
    title: "Secondary Review",
    description:
      "You receive tailored guidance to submit a strong second review request while we closely analyze your account to maximize the chances of a successful resolution.",
    image: "/step-4.png",
  },
  {
    title: "Timeline & Updates",
    description:
      "Initial responses from platforms typically arrive within 14 days, outlining reinstatement decisions, fund releases, reserve updates, or required next steps.",
    image: "/step-2.png",
  },
  {
    title: "Final Escalation",
    description:
      "If the issue remains unresolved, we escalate the case using all available channels and strategies to achieve the best possible outcome.",
    image: "/step-3.png",
  },
  {
    title: "Additional Processors",
    description:
      "Once compliance is achieved, we help onboard you with our trusted processing partners—ensuring redundancy so your business stays operational without interruption.",
    image: "/step-4.png",
  },
];

export const StepProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stepNumberRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !stepNumberRef.current || !progressBarRef.current) return;

    const ctx = gsap.context(() => {
      const isXlScreen = window.matchMedia("(min-width: 1280px)").matches;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: isXlScreen ? "center 42%" : "center center",
          end: `+=${(processSteps.length - 1) * 700}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Set initial state for all steps except the first one
      stepRefs.current.forEach((step, index) => {
        if (index > 0 && step) {
          gsap.set(step, { y: 400, opacity: 0, scale: 0.7 });
        }
      });

      // Set initial state for all images except the first one
      imageRefs.current.forEach((image, index) => {
        if (index > 0 && image) {
          gsap.set(image, { y: 400, opacity: 0, scale: 0.7 });
        }
      });

      // Animate through each step
      for (let i = 0; i < processSteps.length - 1; i++) {
        const currentStep = stepRefs.current[i];
        const nextStep = stepRefs.current[i + 1];
        const currentImage = imageRefs.current[i];
        const nextImage = imageRefs.current[i + 1];

        if (currentStep && nextStep) {
          // Animate current step out
          tl.to(
            currentStep,
            {
              y: -36,
              opacity: 0,
              scale: 0.82,
              duration: 1,
              ease: "power2.inOut",
            },
            i
          );

          // Animate next step in (parallel)
          tl.to(
            nextStep,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: "power2.inOut",
            },
            i
          );

          // Animate current image out (parallel with text)
          if (currentImage) {
            tl.to(
              currentImage,
              {
                y: -36,
                opacity: 0,
                scale: 0.82,
                duration: 1,
                ease: "power2.inOut",
              },
              i
            );
          }

          // Animate next image in (parallel with text)
          if (nextImage) {
            tl.to(
              nextImage,
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1,
                ease: "power2.inOut",
              },
              i
            );
          }

          // Animate step number out (slide up)
          tl.to(
            stepNumberRef.current,
            {
              y: -30,
              opacity: 0,
              duration: 0.3,
              ease: "power2.in",
            },
            i
          );

          // Update step number text and animate in (slide down from above)
          tl.set(
            stepNumberRef.current,
            {
              innerText: i + 2 < 10 ? `0${i + 2}` : `${i + 2}`,
              y: 30,
            },
            i + 0.3
          );

          tl.to(
            stepNumberRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.3,
              ease: "power2.out",
            },
            i + 0.3
          );

          // Update progress bar
          tl.to(
            progressBarRef.current,
            {
              width: `${((i + 2) / processSteps.length) * 100}%`,
              duration: 1,
              ease: "power2.inOut",
            },
            i
          );
        }
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex flex-col w-full max-w-[1440px]  pb-16 md:py-24 lg:py-32 xl:pt-40 xl:pb-16 justify-center mx-auto items-center relative">
      <div className="flex flex-col w-full max-w-[1140px] justify-end sm:justify-start items-center sm:items-start gap-4 md:gap-6 mx-auto pt-[340px] sm:pt-[150px] h-[20%] px-4 ">
          <div className="relative w-full" data-aos="fade-up" data-aos-duration="1500">
            <TextFade className="flex flex-col items-center gap-3 md:gap-4 relative w-full" direction="up">
              <h2 className="text-4xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-center leading-[30px] sm:leading-normal">
                Our simple 7{" "}<br className="block sm:hidden"/>
               <span style={{ fontFamily: '"Times New Roman", serif' }} className="italic bg-gradient-to-r from-[#683fd9] to-[#893ed4] bg-clip-text text-transparent">
            step process
          </span>
              </h2>
              <p className="relative w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-body-text text-base md:text-lg text-center tracking-[0] leading-6 md:leading-7">
                How Suitsnine Solutions Works
              </p>
            </TextFade>
          </div>
      </div>
      <div className="relative w-full ">
        <div className="flex flex-col md:flex-row justify-center items-center md:items-center gap-6 md:gap-8 lg:gap-12 xl:gap-[50px] px-4 py-8 md:py-12 lg:py-16 xl:py-[5%]">
          <div className="inline-flex h-[30px] md:h-[150px] lg:h-[180px] xl:h-[210px] items-center relative">
            <div className="relative w-fit [font-family:'Open_Sans',Helvetica] font-normal text-headings text-[56px] md:text-[42px] lg:text-[50px] xl:text-[58.6px] text-center tracking-[-1.5px] md:tracking-[-1.8px] lg:tracking-[-2.1px] xl:tracking-[-2.34px] leading-[normal] whitespace-nowrap">
              /
            </div>

            <div className="relative w-[50px] md:w-[58px] lg:w-[65px] xl:w-[72px]">
              <div className="flex flex-col w-full items-center gap-[15px] md:gap-[18px] lg:gap-[20px] xl:gap-[21px] relative">
                <div
                  ref={stepNumberRef}
                  className="self-stretch font-normal text-headings text-[56px] md:text-[42px] lg:text-[50px] xl:text-[58.6px] tracking-[-1.5px] md:tracking-[-1.8px] lg:tracking-[-2.1px] xl:tracking-[-2.34px] leading-[normal] relative [font-family:'Inter',Helvetica] text-center"
                >
                  01
                </div>
              </div>
            </div>
          </div>

          <div className="relative  w-[180px] h-[200px] sm:w-[200px] sm:h-[320px] md:w-[220px] md:h-[350px] lg:w-[240px] lg:h-[380px] xl:w-[250px] xl:h-[400px] ">
            {processSteps.map((step, index) => (
              <img
                key={index}
                ref={(el) => (imageRefs.current[index] = el)}
                className="absolute object-contain top-0 left-0 w-full h-full"
                alt={`Frame ${index + 1}`}
                src={step.image}
                style={{ willChange: 'transform, opacity' }}
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center justify-center w-full sm:w-[400px] md:w-[420px] lg:w-[480px] xl:w-[550px] h-[200px]">

            
            {processSteps.map((step, index) => (
              <div
                key={index}
                ref={(el) => (stepRefs.current[index] = el)}
                className="flex h-auto my-auto flex-col w-full text-center sm:text-start items-center justify-center sm:items-start gap-4 md:gap-5 lg:gap-6 absolute top-0 left-0"
                style={{ willChange: 'transform, opacity' }}
              >
                <h3 className="relative w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-headings text-3xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl tracking-[-0.5px] md:tracking-[-0.6px] lg:tracking-[-0.68px] xl:tracking-[-0.72px] leading-[28px] sm:leading-[32px] md:leading-[36px] lg:leading-[38px] xl:leading-[39.6px]">
                  {step.title}
                </h3>

                <p className="relative w-full [font-family:'Inter',Helvetica] font-normal text-body-text text-lg sm:text-base md:text-base lg:text-lg xl:text-lg tracking-[0] leading-6 md:leading-6 lg:leading-7">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center px-4">
          <div className="w-full max-w-[1140px]">
            <div className="w-full h-1.5 md:h-2 bg-[#f0f2ff]" />
            <div
              ref={progressBarRef}
              className="h-1.5 md:h-2 bg-[linear-gradient(90deg,rgba(20,71,230,1)_0%,rgba(176,57,206,1)_100%)] -mt-1.5 md:-mt-2 transition-all"
              style={{ width: `${(1 / processSteps.length) * 100}%`, willChange: 'width' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
