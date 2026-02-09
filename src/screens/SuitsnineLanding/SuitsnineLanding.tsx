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

const scrollingNumbers = ["1", "2", "3", "4", "56", "7", "8", "9"];

export const SuitsnineLanding = (): JSX.Element => {
  return (
    <div className="bg-[#f0f3ff] overflow-hidden w-full justify-center mx-auto relative pt-20">
       <HeroSection />
      <PlatformsSection />
      <SuccessSection />
       <WhyPaymentSection />
      <AboutUsSection />
      <AssessmentSection />
      <RecoveryPartnerSection />
      <StepProcessSection />
      {/* <TrustedSection /> */}
      <TestimonialsSection />
      <FooterSection />
    </div>
  );
};
