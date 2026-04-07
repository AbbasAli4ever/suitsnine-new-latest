import React from "react";
import { Button } from "../../components/ui/button";
import { AboutUsSection } from "./sections/AboutUsSection";

import { FooterSection } from "./sections/FooterSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

import { SuccessSection } from "./sections/SuccessSection";

import { WhyPaymentSection } from "./sections/WhyPaymentSection";
import AssessmentSection from "./sections/AssessmentSection";
import { RecoveryPartnerSection } from "./sections/RecoveryPartnerSection";
import { StepProcessSection } from "./sections/StepProcessSection";

import { HeroSection } from "./sections/HeroSection";
import { PlatformsSection } from "./sections/PlatformsSection";
import { TrustedSection } from "./sections/TrustedSection";
import {FundsRecover} from "./sections/FundsRecover";
import FrozenFunds from "./sections/FrozenFunds";
import HandlingMoneyStranger from "./sections/HandlingMoneyStranger";
import MoneyBack from "./sections/MoneyBack";
import ReviewSection from "./sections/ReviewSection";
import RecoveredProof from "./sections/RecoveredProof";
import CircularSlider from "./sections/CircularSlider";
import TestimonialFrozenMoney from "./sections/TestimonialFrozenMoney";
const scrollingNumbers = ["1", "2", "3", "4", "56", "7", "8", "9"];

export const SuitsnineLanding = (): JSX.Element => {
  return (
    <div className="bg-[#f0f3ff] overflow-hidden w-full justify-center mx-auto relative pt-20">
       <HeroSection />
       <FundsRecover/>
       <FrozenFunds/>
     {/* <ProcessSection/> */}
      <RecoveredProof/>
      <CircularSlider/>
      {/* <PlatformsSection /> */}
      {/* <SuccessSection /> */}
     
       {/* <WhyPaymentSection />  */}
      {/* <AboutUsSection /> */}
      {/* <AssessmentSection /> */}
      {/* <RecoveryPartnerSection /> */}
      {/* <StepProcessSection /> */}
      <HandlingMoneyStranger/>
      {/* <MoneyBack/> */}
        <ReviewSection/>
      {/* <TrustedSection /> */}
      <TestimonialsSection />
      <TestimonialFrozenMoney/>
      <FooterSection />
      <div
        className="fixed bottom-6 right-8 z-50 animate-whatsappGlow rounded-full cursor-pointer"
        data-aos="zoom-in"
        data-aos-delay="1000"
      >
        <a
          href="https://api.whatsapp.com/send?phone=447848102776"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/whatsapp.png"
            alt="whatsapp"
            className="h-[70px] w-[70px]"
          />
        </a>
      </div>
    </div>
  );
};
