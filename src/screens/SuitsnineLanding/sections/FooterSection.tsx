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
      <div className="relative w-full bg-[#ffffff] pt-12 sm:pt-20 md:pt-28 lg:pt-32 xl:pt-[217px] pb-0 sm:pb-20 md:pb-28 lg:pb-32 xl:pb-[0px]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[150px]">
          <div className="flex flex-col gap-8 sm:gap-10 md:gap-12 xl:gap-[45px]">
            <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-10 md:gap-16 lg:gap-20 xl:gap-24">
              <div className="flex items-center gap-[5.08px] w-full lg:w-auto justify-start lg:justify-start">
                <img
                  className="w-48 sm:w-40 md:w-48 lg:w-72 h-auto"
                  alt="Suitsnine"
                  src="/logo.svg"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start justify-center sm:justify-around gap-8 sm:gap-12 md:gap-20 lg:gap-28 xl:gap-36 flex-1 w-full">
                <div className="flex flex-col sm:flex-row items-start justify-between sm:justify-start gap-8 sm:gap-12 md:gap-16 lg:gap-20 flex-1 w-full sm:w-auto">
                  
                  {/* Useful Links */}
                  <nav className="w-full sm:w-[149px]" data-aos="fade-up" data-aos-duration="1200">
                    <TextFade direction="up">
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-2xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Useful Links
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {usefulLinks.map((link, index) => (
                          <li key={index}>
                            <Link href={link.url} className="hover:underline">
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
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-2xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Help
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {helpLinks.map((link, index) => (
                          <li key={index}>
                            {link.external ? (
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                              >
                                {link.name}
                              </a>
                            ) : (
                              <Link href={link.url} className="hover:underline">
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
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Social
                      </h3>
                      <ul className="[font-family:'Inter',Helvetica] font-normal text-headings text-md sm:text-base tracking-[0.40px] leading-8 sm:leading-10 md:leading-[46.5px]">
                        {socialLinks.map((link, index) => (
                          <li key={index}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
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
                      <h3 className="[font-family:'Inter',Helvetica] font-bold text-headings text-xl sm:text-2xl tracking-[0] leading-[27px] mb-4 sm:mb-6 md:mb-[31px]">
                        Offices
                      </h3>
                      <div className="[font-family:'Inter',Helvetica] font-normal text-headings text-sm sm:text-base tracking-[0.40px] leading-6 sm:leading-7">
                        {offices.map((office, index) => (
                          <div key={index} className="mb-4">
                            <p className="font-semibold">{office.name}</p>
                            <p className="text-gray-600">{office.address}</p>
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
              <TextFade direction="up" className="py-6">
                <p className="[font-family:'Inter',Helvetica] font-normal text-xs sm:text-sm md:text-[15px] leading-tight sm:leading-[15px] text-left">
                  <span className="text-[#00021d] tracking-[0] leading-[22.5px]">
                    © 2026 Suitsnine All rights reserved
                  </span>
                </p>
              </TextFade>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};
