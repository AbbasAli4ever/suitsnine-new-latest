import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { TextFade } from "@/components/animation/TextFade";
import Link from "next/link";


const faqItems = [
  {
    question: "What does Suitsnine do?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
    duration: "1200",
  },
  {
    question: "Which processors do you work with?",
    answer:
      "We recover held, frozen, or delayed funds from major payment processors, guaranteed, or you don't pay.",
      duration: "1500",
  },
 {
  question: "How long does it take?",
  answer:
    "In most situations, funds are successfully recovered within 1–2 weeks.",
  duration: "1800",
},

];

export const TestimonialsSection = ()  => {
  return (
    <section
      className="flex flex-col w-full items-start relative max-w-[1440px] mx-auto z-10 "
      data-aos="fade-up"
      data-aos-duration="700"
    >
   

      <div className="relative w-full">
        <div className="flex justify-center py-0 sm:pb-[100px] sm:pt-[0px] px-4">
          <div className="w-full max-w-[1290px] grid grid-cols-1 lg:grid-cols-2 gap-12 py-10 sm:py-40">
            <div className="flex flex-col items-start gap-8 lg:gap-10">
            {/* Title with two-line styling */}
            <TextFade direction="up">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-none text-gray-900" data-aos="fade-right" data-aos-duration="1500">
                Frequently Asked
                <br />
                <span style={{ fontFamily: '"Times New Roman", serif' }} className="italic bg-gradient-to-r from-[#1447E6] to-[#4e42dd] bg-clip-text text-transparent" data-aos="fade-right" data-aos-duration="1500">Questions</span>
              </h2>
            </TextFade>

            {/* Orange Button */}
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
          data-aos="fade-right" data-aos-duration="1500"
          className="w-[280px]"
        >
          Get Free Assessment
        </Button>
        </Link>


        <div className="absolute -right-[140px] sm:right-auto top-[100px] sm:top-auto sm:relative w-[226px] h-[221px] ml-auto flex " data-aos="fade-up" data-aos-duration="1500">
          <div className="absolute left-0 sm:-left-5 w-4 sm:w-10 h-4 sm:h-10 bg-[#ee952d] rounded-[40px]" />

          <div className="absolute w-[70px] sm:w-[91.15%] top-3 h-[70px] sm:h-[209px] bg-[url(/bubble-purple-png.png)] bg-cover bg-[50%_50%]" />
        </div>
          </div>

           <div className="flex flex-col w-full max-w-[560px] items-start gap-3">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-none rounded-xl shadow-md overflow-hidden bg-white"
                  data-aos="fade-left" data-aos-duration={item.duration}
                >
                  {/* Accordion Trigger (Header) */}
                  <AccordionTrigger className="flex items-center justify-between p-6 hover:no-underline">
                    <span className="text-base font-semibold text-gray-900 text-left">
                      {item.question}
                    </span>
                  </AccordionTrigger>
                  
                  {/* Accordion Content (Body) */}
                  <AccordionContent className="px-6 pb-6 pt-0">
                    <p className="text-sm font-normal text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          </div>
        </div>

      </div>
      <div className="flex w-full justify-center px-4 relative py-14 sm:py-0">
      <Card data-aos="fade-up"
            data-aos-duration="1500" className="w-full max-w-[1000px] rounded-[15px] relative sm:absolute bottom-auto sm:-bottom-[150px] z-auto sm:z-50 shadow-[0px_19px_41px_#66c4db1a,0px_75px_75px_#66c4db17,0px_169px_101px_#66c4db0d,0px_301px_120px_#66c4db03,0px_470px_131px_transparent] bg-[linear-gradient(90deg,rgba(31,44,143,1)_0%,rgba(9,13,41,1)_100%)] border-0">
                  <CardContent className="flex flex-col items-center gap-6 sm:gap-7 md:gap-8 lg:gap-9 xl:gap-9 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-[70px] py-8 sm:py-10 md:py-12 lg:py-14 xl:py-[50px]">
                    <TextFade direction="up">
                      <div className="flex flex-col items-center gap-3 sm:gap-4 md:gap-[18px] w-full" data-aos="fade-up" data-aos-duration="1500">
                        <div className="flex flex-col sm:flex-row items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-center sm:text-left">
                          <span className="font-bold text-2xl sm:text-3xl md:text-[32px] lg:text-[36px] xl:text-[40.5px] tracking-[-0.33px] leading-tight sm:leading-[44.6px]">
                            Have a project in mind?{" "}
                          </span>
                          <span style={{ fontFamily: '"Times New Roman", serif' }} className="[font-family:'Times_New_Roman-BoldItalicMT',Helvetica] font-bold italic text-3xl sm:text-4xl md:text-[44px] lg:text-[50px] xl:text-[56px] tracking-[-0.63px] leading-tight sm:leading-[61.6px]">
                            Let&#39;s Talk
                          </span>
                        </div>
                        <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm sm:text-base md:text-[16.5px] text-center tracking-[0] leading-6 sm:leading-7 md:leading-[27px]">
                          We help vendors reduce losses, strengthen cash flow, and
                          protect revenue.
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
                             size="lg"
                             icon="/buttonarrow.png"
                             iconAlt="arrow"
                             iconWidth={24}
                             iconHeight={24}
                             className="border border-white"
                             data-aos="fade-up" data-aos-duration="1500"
                           >
                             Get Free Analysis
                           </Button>
                           </Link>
                  </CardContent>
                </Card>
                </div>
    </section>
  );
};
