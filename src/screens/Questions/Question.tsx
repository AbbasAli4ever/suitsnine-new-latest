"use client";
import React, { useState, useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

gsap.registerPlugin();

// Types
type PlatformLogo = {
  name: string;
  image: string;
  width: number;
  height: number;
};

type Answer = {
  id: string;
  text: string;
  value: string;
};

type QuestionData = {
  id: number;
  blackText: string;
  gradText: string;
  answerType: "grid" | "multiple-choice";
  answers: Answer[] | PlatformLogo[];
};

// Platform Logos for Question 1
const platformLogos: PlatformLogo[] = [
  { name: "PayPal", image: "/1.png", width: 116, height: 32 },
  { name: "Revolut", image: "/2.png", width: 116, height: 35 },
  { name: "Airwallex", image: "/3.png", width: 116, height: 35 },
  { name: "Square", image: "/4.png", width: 116, height: 35 },
  { name: "Klarna", image: "/5.png", width: 116, height: 35 },
  { name: "Coinbase", image: "/6.png", width: 116, height: 35 },
  { name: "Square", image: "/7.png", width: 116, height: 35 },
  { name: "PayPal", image: "/8.png", width: 116, height: 32 },
  { name: "Revolut", image: "/9.png", width: 116, height: 35 },
  { name: "Airwallex", image: "/1.png", width: 116, height: 35 },
  { name: "Coinbase", image: "/2.png", width: 116, height: 35 },
  { name: "Klarna", image: "/3.png", width: 116, height: 35 },
  { name: "PayPal", image: "/4.png", width: 116, height: 32 },
  { name: "Revolut", image: "/9.png", width: 116, height: 35 },
  { name: "Airwallex", image: "/5.png", width: 116, height: 35 },
  { name: "Square", image: "/6.png", width: 116, height: 35 },
  { name: "Klarna", image: "/7.png", width: 116, height: 35 },
  { name: "Coinbase", image: "/8.png", width: 116, height: 35 },
];

// Questions Data
const questions: QuestionData[] = [
  {
    id: 1,
    blackText: "Which platform",
    gradText: "holding your funds?",
    answerType: "grid",
    answers: platformLogos,
  },
  {
    id: 2,
    blackText: "How much money",
    gradText: "currently frozen?",
    answerType: "multiple-choice",
    answers: [
      { id: "q2-1", text: "Under $20,000", value: "under_20k" },
      { id: "q2-2", text: "$20,000 - $50,000", value: "20k_50k" },
      { id: "q2-3", text: "$50,000 - $150,000", value: "50k_150k" },
      { id: "q2-4", text: "$150,000 +", value: "over_150k" },
    ],
  },
  {
    id: 3,
    blackText: "How long have your funds",
    gradText: "been on hold?",
    answerType: "multiple-choice",
    answers: [
      { id: "q3-1", text: "Less than 1 week", value: "less_1week" },
      { id: "q3-2", text: "1-4 weeks", value: "1_4weeks" },
      { id: "q3-3", text: "1-3 months", value: "1_3months" },
      { id: "q3-4", text: "3+ months", value: "over_3months" },
    ],
  },
  {
    id: 4,
    blackText: "Did the payment processor",
    gradText: "give you a reason?",
    answerType: "multiple-choice",
    answers: [
      { id: "q4-1", text: "Yes, specific reason", value: "specific_reason" },
      { id: "q4-2", text: "Vague explanation", value: "vague" },
      { id: "q4-3", text: "No reason given", value: "no_reason" },
      { id: "q4-4", text: "Multiple reasons", value: "multiple_reasons" },
    ],
  },
  {
    id: 5,
    blackText: "Have you already tried",
    gradText: "resolving it yourself?",
    answerType: "multiple-choice",
    answers: [
      { id: "q5-1", text: "Yes, multiple times", value: "multiple_times" },
      { id: "q5-2", text: "Yes, once or twice", value: "once_twice" },
      { id: "q5-3", text: "No, haven't tried", value: "not_tried" },
      { id: "q5-4", text: "Currently trying", value: "currently_trying" },
    ],
  },
];

type QuestionProps = {
  onBack?: () => void;
};

export const Question = ({ onBack }: QuestionProps): JSX.Element => {
  const router = useRouter();
const [displayQuestionNumber, setDisplayQuestionNumber] = useState("01");

  // State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isAnimating, setIsAnimating] = useState(false);
  const [showWaiting, setShowWaiting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Refs
  const sectionRef = useRef<HTMLDivElement>(null);
  const questionNumberRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const questionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const answerRefs = useRef<(HTMLDivElement | null)[]>([]);

  // GSAP Initial Setup
  useLayoutEffect(() => {
    if (
      !sectionRef.current ||
      !questionNumberRef.current ||
      !progressBarRef.current
    )
      return;

    const ctx = gsap.context(() => {
      // Set initial states for all questions except first
      questionRefs.current.forEach((q, index) => {
        if (index > 0 && q) {
          gsap.set(q, { x: "100%", opacity: 0 });
        }
      });

      // Set initial states for all answer sets except first
      answerRefs.current.forEach((a, index) => {
        if (index > 0 && a) {
          gsap.set(a, { x: "100%", opacity: 0 });
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Animation Functions
  const animateToNextQuestion = (nextIndex: number) => {
    if (isAnimating) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setCurrentQuestion(nextIndex);
        setIsAnimating(false);
        setSelectedOption(null);
      },
    });

    const currentQ = questionRefs.current[currentQuestion];
    const nextQ = questionRefs.current[nextIndex];
    const currentA = answerRefs.current[currentQuestion];
    const nextA = answerRefs.current[nextIndex];

    // Animate current question out (slide left)
    tl.to(
      currentQ,
      {
        x: "-100%",
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
      },
      0
    );

    // Animate current answers out (slide left)
    tl.to(
      currentA,
      {
        x: "-100%",
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
      },
      0
    );

    // Animate next question in (from right)
    tl.fromTo(
      nextQ,
      { x: "100%", opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.inOut" },
      0
    );

    // Animate next answers in (from right)
    tl.fromTo(
      nextA,
      { x: "100%", opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.inOut" },
      0
    );

    // Animate question number (slide up, change, slide down)
    tl.to(
      questionNumberRef.current,
      {
        y: -30,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      },
      0
    );

    tl.set(
      questionNumberRef.current,
      {
        innerText:
          nextIndex + 1 < 10 ? `0${nextIndex + 1}` : `${nextIndex + 1}`,
        y: 30,
      },
      0.3
    );

    tl.to(
      questionNumberRef.current,
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      },
      0.3
    );

    // Update progress bar
    tl.to(
      progressBarRef.current,
      {
        width: `${(nextIndex / questions.length) * 100}%`,
        duration: 2,
        ease: "power2.inOut",
      },
      0
    );
  };

  const showWaitingScreen = () => {
    setShowWaiting(true);

    gsap.fromTo(
      ".waiting-screen",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
    );

    // Simulate evaluation (4 seconds)
    setTimeout(() => {
      showResultsScreen();
    }, 4000);
  };

  const showResultsScreen = () => {
    setShowWaiting(false);
    setShowResults(true);

    const tl = gsap.timeline();

    tl.fromTo(
      ".results-card",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );

    // Animate percentage counter
    tl.fromTo(
      ".percentage-number",
      { innerText: "0%" },
      {
        innerText: "14%",
        duration: 2,
        ease: "power1.inOut",
        snap: { innerText: 1 },
      },
      "-=0.5"
    );
  };

  // Click Handlers
  const handleGridClick = (
    platform: PlatformLogo,
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (isAnimating) return;

    const target = event.currentTarget;

    // Create ripple effect
    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";
    const rect = target.getBoundingClientRect();
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    target.appendChild(ripple);

    // GSAP ripple animation
    gsap.to(ripple, {
      scale: 2,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => ripple.remove(),
    });

    // Highlight selected state
    setSelectedOption(platform.name);

    // Trigger transition after brief delay
    setTimeout(() => {
      setAnswers((prev) => ({ ...prev, [currentQuestion]: platform.name }));
      animateToNextQuestion(currentQuestion + 1);
    }, 400);
  };

  const handleMCClick = (answer: Answer) => {
    if (isAnimating) return;

    setSelectedOption(answer.id);

    // Subtle scale animation
    gsap.to(`#answer-${answer.id}`, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
    });

    setTimeout(() => {
      setAnswers((prev) => ({ ...prev, [currentQuestion]: answer.value }));

      if (currentQuestion < questions.length - 1) {
        animateToNextQuestion(currentQuestion + 1);
      } else {
        showWaitingScreen();
      }
    }, 400);
  };

  return (
    <div className="w-full flex bg-white">
      <div
        ref={sectionRef}
        className="w-full min-h-screen relative overflow-hidden bg-[linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(182,225,246,1)_100%)]"
      >
        {/* Background Images */}
        <div className="absolute top-[-100px] sm:top-[-157px] -left-10 sm:-left-20 w-[1959px] h-[501px] opacity-20 sm:opacity-30 overflow-hidden">
          <Image
            className="left-10 sm:left-20 w-[600px] sm:w-[843px] h-[130px] sm:h-[184px] absolute top-[100px] sm:top-[157px] object-cover"
            alt="Gradient background stripe"
            src="/image-657.png"
            width={843}
            height={184}
            priority
          />

          <Image
            className="left-[300px] sm:left-[510px] w-[700px] sm:w-[1010px] h-[240px] sm:h-[344px] absolute top-[100px] sm:top-[157px] object-cover"
            alt="Gradient background stripe"
            src="/image-657.png"
            width={1010}
            height={344}
            priority
          />
        </div>

        {/* Main Content */}
        <div className="flex flex-col w-full mt-2 items-center px-4 sm:px-6 lg:px-4 py-4 sm:py-6 lg:py-4 gap-6 sm:gap-8">
          {/* Progress Indicator */}
          <div className="flex flex-col w-full max-w-[1140px] items-start gap-2">
            <div className="flex items-center justify-between w-full">
              <div className="inline-flex items-start">
                <div className="[font-family:'Inter',Helvetica] font-normal text-black text-[36px] sm:text-[48px] lg:text-[58.6px] text-center tracking-[-1.5px] sm:tracking-[-2px] lg:tracking-[-2.34px] leading-[normal]">
                 /<span ref={questionNumberRef}>{displayQuestionNumber}</span>

                </div>
              </div>

              {/* Back Button */}
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="relative z-20 flex shrink-0 items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-gray-100 border border-gray-300 transition-all duration-300 hover:shadow-md active:scale-95 cursor-pointer pointer-events-auto"
                  aria-label="Go back"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none rotate-180"
                  >
                    <path
                      d="M9 18l6-6-6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="pointer-events-none text-sm sm:text-base font-medium">Back</span>
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 sm:h-2 bg-[#f0f2ff] relative">
              <div
                ref={progressBarRef}
                className="h-1.5 sm:h-2 bg-[linear-gradient(90deg,rgba(20,71,230,1)_0%,rgba(176,57,206,1)_100%)]"
                style={{ width: `${(0 / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Questions Container */}
          <div className="relative w-full max-w-[691px] min-h-[80px] sm:min-h-[100px] lg:min-h-[110px]">
            {questions.map((question, index) => (
              <div
                key={index}
                ref={(el) => (questionRefs.current[index] = el)}
                className="absolute top-0 left-0 w-full flex flex-col items-center justify-center px-2"
                style={{ willChange: "transform, opacity" }}
              >
                <div
                  style={{ fontFamily: '"Times New Roman", serif' }}
                  className="flex flex-col items-center justify-center text-center text-[28px] sm:text-[36px] md:text-[44px] lg:text-[50px] xl:text-[56px] italic leading-[1.2] sm:leading-[1.3] lg:leading-[54px]"
                >
                  <span className="text-black">{question.blackText}</span>
                  <span className="bg-[linear-gradient(90deg,rgba(20,71,230,1)_0%,rgba(176,57,206,1)_100%)] pb-3 sm:pb-4 lg:pb-5 [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]">
                    {question.gradText}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Answers Container */}
          <div className="relative w-full max-w-[1080px] min-h-[300px] sm:min-h-[350px] lg:min-h-[400px]">
            {questions.map((question, qIndex) => (
              <div
                key={qIndex}
                ref={(el) => (answerRefs.current[qIndex] = el)}
                className="absolute top-0 left-0 w-full flex justify-center"
                style={{ willChange: "transform, opacity" }}
              >
                {question.answerType === "grid" ? (
                  // Grid Options (Question 1)
                  <div className="w-full">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-0">
                      {(question.answers as PlatformLogo[]).map(
                        (platform, index) => (
                          <div
                            key={index}
                            onClick={(e) => handleGridClick(platform, e)}
                            className="relative flex h-[120px] sm:h-[140px] md:h-[160px] xl:h-[170px] items-center justify-center px-2 sm:px-3 md:px-4 py-0 border-[0.93px] border-solid border-white transition-all duration-300 hover:scale-105 hover:bg-[#eaf6fc] hover:border-[#edeefc] hover:shadow-[0px_16px_36px_#45b0d30f,0px_66px_66px_#45b0d30d,0px_148px_89px_#45b0d308,0px_263px_105px_#45b0d303,0px_411px_115px_transparent] cursor-pointer overflow-hidden active:scale-95"
                            style={{
                              backgroundColor:
                                selectedOption === platform.name
                                  ? "#eaf6fc"
                                  : "transparent",
                            }}
                          >
                            <Image
                              src={platform.image}
                              alt={`${platform.name} logo`}
                              width={platform.width}
                              height={platform.height}
                              className="object-contain w-[70px] sm:w-[85px] md:w-[100px] xl:w-[116px] h-auto"
                            />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  // Multiple Choice Options (Questions 2-5)
                  <div className="flex flex-col gap-3 sm:gap-4 max-w-[500px] w-full px-2 sm:px-0">
                    {(question.answers as Answer[]).map((answer, idx) => (
                      <button
                        id={`answer-${answer.id}`}
                        key={answer.id}
                        onClick={() => handleMCClick(answer)}
                        className={`
                          relative flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5
                          rounded-[30px] sm:rounded-[40px]
                          ${idx % 2 === 0 ? "bg-white" : "bg-[#d4ebf5]"}
                          border border-transparent
                          hover:scale-105 hover:shadow-[0px_4px_16px_rgba(0,0,0,0.08)]
                          active:scale-95
                          transition-all duration-300
                          ${
                            selectedOption === answer.id
                              ? "shadow-[0px_4px_20px_rgba(104,63,217,0.3)] border-[#683fd9]"
                              : ""
                          }
                        `}
                      >
                        {/* Numbered Circle */}
                        <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#b6e1f6] text-black font-bold text-xl sm:text-2xl flex-shrink-0 border-2 sm:border-[3px] border-white">
                          {idx + 1}
                        </div>

                        {/* Answer Text */}
                        <span className="text-base sm:text-xl font-semibold text-black text-left flex-1">
                          {answer.text}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Waiting Screen */}
        {showWaiting && (
          <div className="waiting-screen fixed inset-0 flex items-center justify-center bg-[linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(182,225,246,1)_100%)] z-50 px-4">
            <div className="bg-white rounded-[30px] sm:rounded-[40px] relative p-6 sm:p-8 md:p-12 w-full max-w-[500px] sm:max-w-[600px] md:max-w-[700px] h-auto sm:h-[350px] md:h-[370px] shadow-2xl text-center items-center justify-center flex flex-col">
              <div className="w-[180px] sm:w-[220px] md:w-[280px] absolute -top-[180px] sm:-top-[150px] md:-top-[200px] left-1/2 -translate-x-1/2">
                <Image
                  src="/bear.png"
                  alt="Cookie Monster"
                  width={280}
                  height={280}
                  className="object-contain"
                />
              </div>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-6 sm:mt-8 md:mt-10 italic"
                style={{ fontFamily: '"Times New Roman", serif' }}
              >
                Wait a Bit
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 px-2">
                We are evaluating based on your provided data
              </p>
            </div>
          </div>
        )}

        {/* Results Screen */}
        {showResults && (
          <div className="results-screen fixed inset-0 flex items-center justify-center bg-[linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(182,225,246,1)_100%)] z-50 px-4">
            <div className="results-card bg-white bg-[url('/resultBG.png')] bg-center bg-cover bg-no-repeat rounded-[30px] sm:rounded-[40px] p-6 sm:p-8 md:p-12 shadow-2xl w-full max-w-[500px] sm:max-w-[600px] md:max-w-[700px] h-auto sm:h-[350px] md:h-[370px] text-center flex flex-col items-center justify-center">
              <h3 className="text-base sm:text-lg md:text-xl font-bold mt-4 sm:mt-6 md:mt-10">
                Congratulations!
              </h3>

              <div className="percentage-number text-[40px] sm:text-[50px] md:text-[60px] font-bold ">
                99%
              </div>

              <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-4 sm:mb-6 px-2">
                chance your funds can be released.
                <br />
                Get in touch to make it happen!
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full max-w-[400px]">
                <Link
                  href="https://api.whatsapp.com/send?phone=447848102776"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    variant="orange"
                    size="xl"
                    icon="/buttonarrow.png"
                    iconAlt="arrow"
                    iconWidth={24}
                    iconHeight={24}
                    className="text-sm sm:text-base md:text-lg px-6 sm:px-8 w-full"
                  >
                    Contact Now
                  </Button>
                </Link>

                <div className="flex-1">
                  <Link
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      variant="secondary"
                      size="xl"
                      icon="/buttonarrow.png"
                      iconAlt="arrow"
                      iconWidth={24}
                      iconHeight={24}
                      className="text-sm sm:text-base md:text-lg px-6 sm:px-8 w-full cursor-pointer"
                    >
                      Back to Home
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ripple Effect Styles */}
      <style jsx>{`
        .ripple-effect {
          position: absolute;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(104, 63, 217, 0.5);
          transform: scale(0);
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};
