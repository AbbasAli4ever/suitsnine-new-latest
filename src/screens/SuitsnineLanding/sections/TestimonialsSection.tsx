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
    question: "Are you legit / licensed / verified?",
    answer:
      "Completely. Suitsnine is a formally registered business entity, verifiable through official company registries. Every legal escalation is carried out with licensed legal professionals. When you engage us, you sign a Power of Attorney — clearly scoped, legally binding, nothing outside that scope. Our no-recovery, no-fee guarantee is contractual. If we don't recover your funds, you owe us nothing. We've recovered over $15M across 1,000+ cases. Our reputation is the entire business.",
    duration: "1200",
  },
  {
    question: "What types of payment processors do you work with?",
    answer:
      "We actively work cases across Stripe, PayPal, Shopify Payments, Checkout.com, Wise, Revolut, and 12+ other major platforms. If your funds are frozen, submit your case and we'll tell you in 30 seconds whether we can help.",
    duration: "1500",
  },
  {
    question: "How long does recovery take?",
    answer:
      "Our average is 14–30 days from intake to fund release. Some cases close in as little as 9 days. More complex cases may take longer — but no client waits months the way they did before finding us. Timeline depends on the processor, the amount, and the compliance situation we find.",
    duration: "1800",
  },
  //What is the Power of Attorney and what does it authorize?
  {
     question: "How does the no-recovery, no-fee guarantee work?",
    answer:
      "Simple: if we don't get your money back, you pay nothing. This isn't a marketing headline — it's written into your service agreement as a contractual guarantee. Our fee is only triggered on a successful recovery. Zero risk on your end, full commitment on ours.",
    duration: "2100",
  },
  {
     question: "What is the Power of Attorney and what does it authorize?",
    answer:
      "The Power of Attorney is a clearly scoped, legally binding document that authorizes our legal team to act on your behalf in communications and formal escalations with the payment processor. It is limited strictly to your case. You retain full ownership of your funds at all times. Nothing happens outside that scope, and you are informed at every step.",
    duration: "2400",
  },
  {
     question: "Why is your success rate 90%?",
    answer:
      "Because we fix compliance before we escalate. Most recovery attempts fail because the account remains non-compliant — processors have no reason to release funds to an account that still violates their policies. We correct that first, then issue legal notices, then escalate across every available channel. Three skill sets, every case. That's why 90% of our clients get their money back.",
    duration: "2400",
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="flex flex-col w-full bg-white items-start relative   z-10 ">
      <div
        className="relative w-full max-w-[1440px] mx-auto"
        data-aos="fade-up"
        data-aos-duration="700"
      >
        <div className="flex justify-center py-0 sm:pb-[100px] sm:pt-[0px] px-4">
          <div className="w-full max-w-[1290px] grid grid-cols-1 lg:grid-cols-2 gap-12 py-10 sm:pb-40 sm:pt-30">
            <div className="flex flex-col items-start gap-8 lg:gap-10">
              {/* Title with two-line styling */}
              <TextFade direction="up">
                <h2
                  className="text-4xl sm:text-5xl md:text-[54px] font-bold leading-none text-gray-900"
                  data-aos="fade-right"
                  data-aos-duration="1500"
                >
                  Frequently Asked
                  <br />
                  <span
                    style={{ fontFamily: '"Times New Roman", serif' }}
                    className="italic bg-gradient-to-r from-[#1447E6] to-[#4e42dd] bg-clip-text text-transparent"
                    data-aos="fade-right"
                    data-aos-duration="1500"
                  >
                    Questions
                  </span>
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
                  data-aos="fade-right"
                  data-aos-duration="1500"
                  className="w-[280px]"
                >
                  Let Us help You
                </Button>
              </Link>

              <div
                className="absolute -right-[140px] sm:right-auto top-[100px] sm:top-auto sm:relative w-[226px] h-[221px] ml-auto flex "
                data-aos="fade-up"
                data-aos-duration="1500"
              >
                <div className="absolute left-0 sm:-left-5 w-4 sm:w-10 h-4 sm:h-10 bg-[#ee952d] rounded-[40px]" />

                <div className="absolute w-[70px] sm:w-[91.15%] top-3 h-[70px] sm:h-[209px] bg-[url(/bubble-purple-png.png)] bg-cover bg-[50%_50%]" />
              </div>
            </div>

            <div className="flex flex-col w-full max-w-[560px] items-start gap-3">
              <Accordion
                type="single"
                collapsible
                className="w-full  space-y-4"
              >
                {faqItems.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border-none rounded-xl shadow-md overflow-hidden bg-white"
                    data-aos="fade-left"
                    data-aos-duration={item.duration}
                  >
                    {/* Accordion Trigger (Header) */}
                    <AccordionTrigger className="flex items-center justify-between bg-[#F5F9FF] p-6 hover:no-underline">
                      <span className="text-base font-semibold text-gray-900 text-left">
                        {item.question}
                      </span>
                    </AccordionTrigger>

                    {/* Accordion Content (Body) */}
                    <AccordionContent className="px-6 pb-6 bg-[#F5F9FF]  pt-0">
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
    
    </section>
  );
};
