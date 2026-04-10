import React from "react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import { TextFade } from "@/components/animation/TextFade";
import Link from "next/link";

const usefulLinks = [
  // { name: "Pricing", url: "#" },
  { name: "About Us", url: "#aboutus" },
];

const helpLinks = [
  { name: "Contact us", url: "https://api.whatsapp.com/send?phone=447848102776", external: true },
  { name: "Terms & Condition", url: "/terms-and-conditions", external: false },
];

const offices = [
  {
    name: "Hong Kong Office",
    address: "RM03, 24/F, HO KING COMM CTR, 2-16 FAYUEN ST, MONG KOK HONG KONG, Mong Kok, Hong Kong",
  },
  {
    name: "Dubai Office",
    address: "Sharjha media city, Al Messaned, Al Mtsannid Suburb, Sharjah, United Arab Emirates",
  },
];
const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/suitsnine/" },
  { name: "Instagram", url: "https://www.instagram.com/suitsnine/" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61585233526767" },
];

export const FooterSection = () => {
  return (
    <footer className="relative w-full bg-transparent mx-auto z-0">
      <div className="relative w-full bg-[#ffffff] pt-[50px] sm:pt-[50px] md:pt-[50px] xl:pt-[50px] pb-0">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[50px]">
          <div className="flex flex-col gap-8 sm:gap-10 md:gap-12 xl:gap-[45px]">
            <div className="flex flex-col xl:flex-row items-start gap-8 flex-wrap sm:gap-10 md:gap-16 lg:gap-12 xl:gap-12">
              <div className="flex items-center gap-[5.08px] w-full lg:w-auto justify-start lg:justify-start">
                <img
                  className="w-48 sm:w-40 md:w-48 lg:w-62 h-auto"
                  alt="Suitsnine"
                  src="/logo.svg"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start justify-center sm:justify-around gap-8 sm:gap-12 md:gap-20 lg:gap-28 xl:gap-36 flex-1 w-full">
                <div className="flex flex-col sm:flex-row flex-wrap items-start justify-between sm:justify-between gap-8 flex-1 w-full sm:w-auto">
                  
                  {/* Useful Links */}
                  <nav className="w-full sm:w-[149px]" data-aos="fade-up" data-aos-duration="1200">
                    <TextFade direction="up">
                      <h3 className="font-inter text-[#00021D] font-bold text-headings text-2xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Useful Links
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-sm sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {usefulLinks.map((link, index) => (
                          <li key={index}>
                            <Link href={link.url} className="hover:underline font-inter font-light text-sm text-[#00021D] ">
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>

                  {/* Help Links */}
                  <nav className="w-full sm:w-[149px]" data-aos="fade-up" data-aos-duration="1500">
                    <TextFade direction="up">
                      <h3 className=" font-inter text-[#00021D] font-bold text-headings text-2xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Help
                      </h3>
                      <ul className=" font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {helpLinks.map((link, index) => (
                          <li key={index}>
                            {link.external ? (
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline font-inter text-sm  text-[#00021D]"
                              >
                                {link.name}
                              </a>
                            ) : (
                              <Link href={link.url} className="hover:underline text-sm font-inter text-[#00021D]">
                                {link.name}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>

                  {/* Social Links */}
                  <nav className="w-full sm:w-[83px]" data-aos="fade-up" data-aos-duration="1800">
                    <TextFade direction="up">
                      <h3 className="font-inter text-[#00021D] font-bold text-headings text-xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Social
                      </h3>
                      <ul className="font-inter font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {socialLinks.map((link, index) => (
                          <li key={index}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline font-inter text-sm  text-[#00021D]"
                            >
                              {link.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </TextFade>
                  </nav>

         <div className="w-full sm:w-[280px]" data-aos="fade-up" data-aos-duration="2000">
                    <TextFade direction="up">
                      <h3 className="font-inter font-bold text-[#00021D] text-headings text-xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Offices
                      </h3>
                      <div className="font-inter font-normal text-headings text-sm sm:text-base tracking-[0.40px] leading-6 sm:leading-7">
                        {offices.map((office, index) => (
                          <div key={index} className="mb-4">
                            <p className="font-semibold text-sm  text-[#00021D]">{office.name}</p>
                            <p className=" text-sm  text-[#00021D]">{office.address}</p>
                          </div>
                        ))}
                      </div>
                    </TextFade>
                  </div>
               
                </div>
              </div>
            </div>

            <div className="relative">
              <Separator className="" />

              <TextFade direction="up" className="pt-6 pb-4">
                <p className="font-inter font-normal text-[11px] text-[#6b7280] leading-relaxed text-left">
                  Legal Disclaimer: Suitsnine is a registered business entity providing fund recovery consultation and legal escalation services in partnership with licensed legal professionals. Results referenced on this website, including recovery amounts, timelines, and success rates, are based on past case outcomes and are not a guarantee of future results. Individual case outcomes vary. The no-recovery, no-fee guarantee applies as defined in your individual service agreement. Suitsnine does not provide legal advice. All legal actions are executed by our licensed legal partners.
                </p>
              </TextFade>
<div className="w-full flex flex-col sm:flex-row justify-between items-center">
              <TextFade direction="up" className="pb-6">
                <p className="font-inter font-normal text-[11px]  leading-tight sm:leading-[15px] text-left">
                  <span className="text-[#6b7280] tracking-[0] leading-[22.5px]">
                    © 2026 Suitsnine All rights reserved
                  </span>
                </p>
              </TextFade>
               <TextFade direction="up" className="pb-6">
                <p className="font-inter font-normal text-[11px] leading-tight sm:leading-[15px] text-left">
                  <span className="text-[#6b7280] tracking-[0] leading-[22.5px]">
                    All legal escalations executed in partnership with licensed legal professionals.
                  </span>
                </p>
              </TextFade>
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};
