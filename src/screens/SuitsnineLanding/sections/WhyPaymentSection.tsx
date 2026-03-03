import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { TextFade } from "@/components/animation/TextFade"; 
import Link from "next/link";

// 1. Define the Interface for a Reason Card Object
interface ReasonCardData {
  bgColor: string;
  icon: string;
  title: string;
  description: string;
  iconWidth: string;
  iconHeight: string;
  animation?: string;
  circleColor?: string;
}

const reasonCards: ReasonCardData[] = [ // Apply the type here
  {
    bgColor: "bg-[#f1e6fb]",
    icon: "/freepik--create-a-very-minimal-handdrawn-lineart-icon-in-th--792.png",
    title: "Compliance & Security Checks",
    description:
      "Platforms may freeze funds while verifying identity, reviewing risk, or investigating flagged activity.",
    iconWidth: "w-[61px]",
    iconHeight: "h-[75px]",
    animation: "fade-up-right",
    circleColor: "#FFFFFF",
  },
  {
    bgColor: "bg-[#fce7eb]",
    icon: "/freepik--create-a-very-minimal-handdrawn-lineart-icon-in-th--793.png",
    title: "Chargebacks & Disputes",
    description:
      "Refund claims or disputes push processors to hold your payments while they assess risk and potential fraud.",
    iconWidth: "w-28",
    iconHeight: "h-[75px]",
    animation: "fade-up",
    circleColor: "#f5aebc",
  },
  {
    bgColor: "bg-[#e3f0fe]",
    icon: "/freepik--create-a-very-minimal-handdrawn-lineart-icon-in-th--793-1.png",
    title: "Unusual Transaction Volume",
    description:
      "Sudden spikes can activate automated risk protocols, causing temporary holds.",
    iconWidth: "w-[68px]",
    iconHeight: "h-[75px]",
    animation: "fade-up-left",
    circleColor: "#b6d7fa",
  },
  {
    bgColor: "bg-[#ffefe2]",
    icon: "/freepik--create-a-very-minimal-handdrawn-lineart-icon-in-th--793-2.png",
    title: "Policy Violations",
    description:
      "Any activity that brushes against platform rules can result in withheld funds.",
    iconWidth: "w-[54px]",
    iconHeight: "h-[75px]",
    animation: "fade-up-right",
    circleColor: "#D9BFFF",
  },
  {
    bgColor: "bg-[#e5f6e1]",
    icon: "/freepik--create-a-very-minimal-handdrawn-lineart-icon-in-th--793-3.png",
    title: "KYC & Verification Gaps",
    description: "Missing or pending documentation slows access to your money.",
    iconWidth: "w-[108px]",
    iconHeight: "h-[75px]",
    animation: "fade-up",
    circleColor: "#D9BFFF",
  },
];

// 2. Type the component props
interface ReasonCardProps {
    card: ReasonCardData;
    index: number;
    spanClass?: string;
    animation?: string;
    circleColor?: string;
}

// 3. Apply the type to the component
const ReasonCard = ({ card, animation, circleColor,index, spanClass = '' }: ReasonCardProps) => (
    <Card
      key={index}
      // Added spanClass for explicit control in the bottom row
      className={`flex flex-col rounded-2xl overflow-hidden shadow-lg border-2 border-solid border-[#e5e5e5ee] ${card.bgColor} ${spanClass}`}
      data-aos={animation}
      data-aos-duration="1500"
    >
      <CardContent className="flex flex-col items-start gap-6 px-6 py-6 pb-6 sm:pb-14 relative h-full">
        {/* Decorative background shape */}
        {index < 3 && (
        <div style={{ backgroundColor: circleColor || '#FFFFFF' }}
          className={`absolute w-[100%] h-[120%] rounded-full opacity-20  ${
            index < 3
              ? '-top-[10%] left-[-60%]'
              : 'top-[-30%] right-[-20%]'
          }`}
        />
        )
        }

        <img
          className={`relative ${card.iconWidth} ${card.iconHeight} z-10`}
          alt={card.title}
          src={card.icon}
          style={{ minHeight: '60px' }}
        />

        <TextFade direction="up">
          <div className="flex flex-col items-start gap-2 relative w-full z-10">
            <h3 className="text-md font-semibold text-[#364153] tracking-tight">
              {card.title}
            </h3>
            <p className="text-sm text-[#364153] leading-relaxed">
              {card.description}
            </p>
          </div>
        </TextFade>
      </CardContent>
    </Card>
);


export const WhyPaymentSection = () => {
  return (
    <section
      className="flex flex-col w-full justify-center items-center  bg-[url(/Rectangle34624548.png)]"
      
    >
      <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 lg:py-44 ">
      
        {/* Main Title Section */}
        <div className="text-center mb-10 sm:mb-12" data-aos="fade-up" data-aos-duration="1500">
          <TextFade direction="up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-black tracking-[-1px]">
              Why Payment <br className="block sm:hidden"/> <span style={{ fontFamily: '"Times New Roman", serif' }} className="italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent">
            Holds Happen?
          </span>
            </h1>
            <p className="mt-4 text-lg sm:text-2xl text-[#364153] max-w-3xl mx-auto">
              Payment platforms pause funds for several reasons. Knowing these
              triggers helps prevent future account issues and keeps your cash
              flowing smoothly.
            </p>
          </TextFade>
        </div>

        {/* 1. Top Row Container (C1, C2, C3) - Standard 3-column equal split */}
        {/* On mobile/tablet, this acts as the first part of the full grid flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {/* The types for card and index are now inferred from reasonCards: ReasonCardData[] */}
            {reasonCards.slice(0, 3).map((card: ReasonCardData, index: number) => (
                <ReasonCard
                  card={card}
                  index={index}
                  key={index}
                  animation={card.animation}
                  circleColor={card.circleColor}
                  spanClass={index === 2 ? "md:col-span-2 lg:col-span-1" : ""}
                />
            ))}
        </div>

        {/* 2. Bottom Row Container (C4, C5, C6) - Uses a 4-column grid for the 1/4, 1/4, 2/4 ratio */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* C4 and C5 - narrow cards (lg:col-span-1) */}
            <ReasonCard 
                card={reasonCards[3]} 
                index={3} 
                key={3}
                spanClass="lg:col-span-1"
                animation="fade-up-right"
            />
            <ReasonCard 
                card={reasonCards[4]} 
                index={4} 
                key={4}
                spanClass="lg:col-span-1"
                animation="fade-up"
            />
            
            {/* C6 (PROMO) - wide card (lg:col-span-2) */}
            <Card
                className="rounded-2xl overflow-hidden shadow-lg
                           bg-gradient-to-r from-[#1F2C8F] to-[#090D29]
                           min-h-[290px] sm:min-h-[300px]
                           lg:col-span-2 /* Double the width of C4 and C5 */
                           md:col-span-2 /* Span full width on medium screens for flow */
                           "
                           data-aos="fade-up-left" data-aos-duration="1500"
            >
                <CardContent className="flex flex-col relative items-start py-6 px-4 sm:py-6 sm:px-10 text-white h-full justify-between">
                    <img
                        className="mb-4 w-4 sm:w-7 h-7 absolute top-2 sm:top-2 left-1 sm:left-4"
                        alt="Highlight"
                        src="/623c9a18994efe262cd60313-highlight-03-svg.svg"
                    />
                    <TextFade direction="up">
                      <div className="flex flex-col gap-0 sm:gap-2">
                          <h2 className="text-2xl sm:text-3xl font-semibold sm:font-extrabold leading-tight">
                              Recover Your Funds Fast & Guaranteed
                          </h2>
                          <p className="mt-4 text-base font-light opacity-90">
                              Don&apos;t wait around. Suitsnine takes the fight off your
                              shoulders and gets your money back to where it belongs.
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
                        iconWidth={24}
                        iconHeight={24}
                        className="border-[1px] sm:border-2 border-white max-w-[161.2px]"
                      >
                        Jump-In
                      </Button>
                  </Link>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
};
