"use client";
import React from "react";
import { AboutUsSection } from "./AboutUsSection";
import { ScrollingText } from "./ScrollingText";

const MoneyBack = () => {
  const teamMembers = [
    {
      name: "Ali Azhar",
      title: "CEO",
      image: "/team-1.png",
    },
    {
      name: "Zain Azhar",
      title: "COO",
      image: "/team-2.png",
    },
    {
      name: "Osama",
      title: "Managing Director",
      image: "/team-3.png",
    },
  ];
  //bg-gradient-to-b from-gray-50 to-white
  return (
    <section className="bg-white ">
      <div className=" bg-gradient-to-b from-[#F0F0FB] from-[0%] to-white to-[20%] py-[50px] px-4">
        <div className="max-w-[1140px] mx-auto">
          <div
            className="text-center mb-12"
            data-aos="zoom-in"
            aos-duration="700"
          >
            <h1 className="text-[32px] md:text-[44.25px] font-inter leading-[44px] font-bold text-[#00021D]">
              The People Who Get Your
            </h1>
            <h2
              className="lg:text-[56px] leading-[110%] text-[36px] font-bold italic bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent"
              style={{ fontFamily: '"Times New Roman", serif' }}
            >
              Money Back
            </h2>
          </div>
          <div className="w-full mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-16 sm:justify-items-start justify-items-center">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="group"
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay={index * 150}
                >
                  <div className="bg-white rounded-[16px] overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                    <div className="overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="max-w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="sm:p-[16px] p-[10px] bg-[#F5F9FF]">
                      <h3 className="text-[18px] mb-0 font-semibold">
                        {member.name}
                      </h3>
                      <p className=" text-[16px] font-semibold text-[#364153]">
                        {member.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ScrollingText />
        </div>
      </div>
    </section>
  );
};

export default MoneyBack;
