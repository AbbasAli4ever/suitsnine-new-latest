"use client";
import React from "react";

const HandlingMoneyStranger = () => {
  const cardsData = [
    {
      id: 1,
      image: "BarChart3.png",
      head: "Built on Real Cases. Not Theory.",
      text: "Our team has spent years inside the payment recovery space. $15M+ recovered across 1,000+ cases. We know exactly what it takes to reverse holds.",
      list: [
        "$15M+ recovered across 1,000+ cases",
        "Cases ranging from $10,000 to $900,000+",
        "Active across 12+ major payment platforms",
      ],
    },
    {
      id: 2,
      image: "Lock.png",
      head: "Legal. Compliance. Risk. All Under One Roof.",
      text: "Fund recovery requires three distinct skill sets working in sync. Most firms only have one. We have all three.",
      list: [
        "Legal partners who issue formal notices",
        "Compliance specialists who fix root issues",
        "Risk analysts who build recovery strategies",
      ],
    },
    {
      id: 3,
      image: "Shield.png",
      head: "Registered & Licensed",
      text: "Suitsnine is a formally registered business entity. All legal actions are executed by licensed professionals.",
      list: [
        "Registered Business Entity",
        "Licensed Legal Partners",
        "Power of Attorney Authorized",
        "Data Privacy Compliant",
      ],
    },
  ];
  return (
    <section className="lg:pt-[50px] pb-[100px] py-[30px] bg-white">
      <div className="max-w-[936px] mx-auto text-center">
        <div className="md:px-0 px-3">
          <div className="mb-4">
            {" "}
            <span className="text-[#EF962C] md:text-[16px] text-[14px] font-semibold bg-[#fef5ea] px-4 py-1 border-2 border-solid border-[#EF962C] rounded-[20px]">
              WHY TRUST US
            </span>
          </div>

          <h2 className="font-inter font-bold lg:text-[44.25px] text-[30px] leading-[110%] tracking-[-0.02em] text-center align-middle">
            You're Not Handing
          </h2>
          <h2 className="font-inter font-bold lg:text-[44.25px] text-[30px] leading-[110%] tracking-[-0.02em] text-center align-middle">
            Your Money to{" "}
            <span
              className="italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text lg:text-[56px] leading-[110%] text-[36px] text-transparent"
              style={{ fontFamily: '"Times New Roman", serif' }}
            >
              Strangers.
            </span>
          </h2>
          <p className="max-w-[609px] font-inter mx-auto md:text-[18px] text-[15px] text-[#364153] leading-[140%] mt-4">
            Here's exactly who we are, what we've done, and why 1,000+
            businesses trusted us with their most critical problem.
          </p>
        </div>
      </div>
      <div className="max-w-[1140px] mx-auto mt-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:px-0 px-3">
          {cardsData.map((card,index) => (
            <div
              key={card.id}
              className="flex-1 bg-[#F5F9FF] hover:bg-white ps-6 py-[29px] pe-[36px] rounded-[13px] transition-shadow duration-300 hover:shadow-[5px_9px_22px_0px_#7D9BE31A,19px_35px_40px_0px_#7D9BE317,42px_79px_54px_0px_#0000000D,74px_141px_64px_0px_#00000003,116px_220px_70px_0px_#00000000]"
             data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay={index * 150}
            >
              <div className="w-16 h-16 mb-4 rounded-full bg-[#00021D] flex items-center justify-center">
                <img src={card.image} alt={card.head} className="w-8 h-8" />
              </div>

              <h3 className=" font-bold font-inter text-[18.02px] max-w-[293px] leading-[25.23px] tracking-[0px]">
                {card.head}
              </h3>
              <p className="mb-3 text-body text-[14px] mt-[12px] font-inter text-[#45556C]">
                {card.text}
              </p>

              {card.list && (
                <ul className="list-none">
                  {card.list.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 mb-[12px]"
                    >
                      <span>
                        <svg
                          width="19"
                          height="19"
                          viewBox="0 0 19 19"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_1099_3536)">
                            <path
                              d="M16.7493 7.68252C17.1002 9.40439 16.8501 11.1945 16.0409 12.7543C15.2316 14.3141 13.9121 15.5494 12.3023 16.2541C10.6926 16.9588 8.88986 17.0903 7.19486 16.6267C5.49985 16.1631 4.015 15.1325 2.98792 13.7067C1.96084 12.2808 1.45362 10.546 1.55083 8.7914C1.64805 7.03684 2.34383 5.36863 3.52214 4.06498C4.70046 2.76133 6.29008 1.90103 8.02592 1.62755C9.76176 1.35408 11.5389 1.68395 13.061 2.56216"
                              stroke="#2B7FFF"
                              strokeWidth="1.53649"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M6.91406 8.45072L9.2188 10.7555L16.9013 3.073"
                              stroke="#2B7FFF"
                              strokeWidth="1.53649"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_1099_3536">
                              <rect
                                width="18.4379"
                                height="18.4379"
                                fill="white"
                              />
                            </clipPath>
                          </defs>
                        </svg>
                      </span>
                      <p className="text-[#00021D] text-[12px] font-inter">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-[1121px] mx-auto mt-[48px] xl:px-0 px-3">
        <div className="w-full rounded-[14px] md:p-[30px] p-[20px] bg-[#F4F3FF] shadow-[0px_3.69px_5.53px_-3.69px_#DBEAFE80,0px_9.22px_13.83px_-2.77px_#DBEAFE80] border-[0.92px] border-[#DBEAFE]">
          <h2 className="text-[22px] font-bold text-[#0F172B] text-center">
            No Recovery, No Fee. Guaranteed.
          </h2>
          <p className="text-[#45556C] font-inter font-normal text-[16.59px] leading-[25.81px] tracking-[0px] max-w-[619px] mx-auto text-center mt-[13px]">
            Our guarantee is real. If we don't get your money back, you don't
            pay us a cent. Zero risk on your end.
          </p>
          <div className="mt-[22px] text-center">
            {" "}
            <p className="text-[#00021D] inline-flex items-center text-[11px] font-semibold bg-[#DBEAFE] px-4 py-2 border-2 border-solid border-[#BEDBFF] rounded-[20px]">
              <span className="me-2">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_1102_4322)">
                    <path
                      d="M10.048 4.60944C10.2585 5.64256 10.1085 6.71662 9.62295 7.65252C9.13741 8.58841 8.34569 9.32956 7.37983 9.75238C6.41397 10.1752 5.33235 10.2541 4.31535 9.97596C3.29835 9.69782 2.40744 9.07943 1.79119 8.22392C1.17494 7.36841 0.870608 6.3275 0.928938 5.27476C0.987267 4.22203 1.40473 3.22111 2.11172 2.43892C2.81871 1.65673 3.77248 1.14055 4.81399 0.97646C5.85549 0.812373 6.92177 1.0103 7.83501 1.53722"
                      stroke="#1447E6"
                      strokeWidth="0.921895"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.14844 5.07038L5.53128 6.45323L10.1408 1.84375"
                      stroke="#1447E6"
                      strokeWidth="0.921895"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_1102_4322">
                      <rect width="11.0627" height="11.0627" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </span>
              90% Success Rate • 100% Risk-Free
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HandlingMoneyStranger;
