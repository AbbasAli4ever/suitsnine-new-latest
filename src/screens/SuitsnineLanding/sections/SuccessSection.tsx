import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { TextFade } from "@/components/animation/TextFade";
const caseStudies = [
  {
    bgColor: "bg-[#e6dceb]",
    title: "$550k Funding Hold Released",
    subtitle: "Half a Mil Back to our Client",
    emailType: "shopify-reserve",
  },
  {
    bgColor: "bg-[#fdc8dc]",
    title: "$900k Funding Hold Released",
    subtitle: "Funds Returned Back",
    emailType: "shopify-payout",
  },
  {
    bgColor: "bg-[#fdafcb]",
    title: "$900k Funding Hold Released",
    subtitle: "Funds Returned Back",
    emailType: "shopify-payout",
  },
  {
    bgColor: "bg-[#bfe0fc]",
    title: "$135,000 Stripe Hold Released",
    subtitle: "All Funds Returned",
    emailType: "paypal-reserve",
  },
];
export const SuccessSection = () => {
  return (
    <section
      id="results"
      className="flex flex-col w-full max-w-[1440px] px-2 lg:px-4 xl:px-0 py-10 sm:py-40 justify-center mx-auto items-center relative scroll-mt-28 xl:scroll-mt-36"
    >
      {/* Heading */}
      <TextFade direction="up">
        <h2

          className="text-center  font-bold leading-[110%] tracking-[-1.12px] text-[35px] md:text-[50px] lg:text-[56px]" data-aos="fade-up"
      data-aos-duration="1500"
        >
          Backed By a 90%
          <br />
          <span style={{ fontFamily: '"Times New Roman", serif' }} className="italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent">
            Success Rate
          </span>
        </h2>
      </TextFade>

      {/* Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 w-full max-w-[1150px] gap-5 sm:gap-10">
        {/* Card 1 */}
        <div className="group cursor-pointer" data-aos="fade-up-right"
      data-aos-duration="1500">
          <div className="bg-[#ccb4d9] sm:bg-[#F0EBF6] relative rounded-xl h-[240px] sm:h-[350px] pt-8 flex flex-col items-start overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
            <img
              src="/screen1.png"
              alt="Shopify Payment 1"
              className="rounded-lg ml-auto scale-75 md:scale-[80%] lg:scale-100 w-[390px] h-[500px] flex absolute top-4 sm:top-32 -right-10 md:-right-16 lg:-right-10 sm:-right-5 -rotate-12 transition-all duration-500 ease-in-out group-hover:top-0"
            />
          </div>

          <TextFade direction="up">
            <h3 className="mt-4 font-semibold text-base md:text-base">
              $550k Funding Hold Released
            </h3>
            <p className="text-gray-600 text-sm md:text-sm">
              Half a Mill Back to our Client
            </p>
          </TextFade>
        </div>

        {/* Card 2 */}
        <div className="group cursor-pointer" data-aos="fade-up-left"
      data-aos-duration="1500">
          <div className="bg-[#fdc8dc] relative rounded-xl h-[240px] sm:h-[350px] pt-8 flex flex-col items-start overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
            <img
              src="/screen2.png"
              alt="Shopify Payment 1"
              className="rounded-lg ml-auto scale-75 md:scale-[80%] lg:scale-100 w-[390px] h-[500px] flex absolute top-4 sm:top-32 -right-10 md:-right-16 lg:-right-10 sm:-right-5 -rotate-12 transition-all duration-500 ease-in-out group-hover:top-0"
            />
          </div>

          <TextFade direction="up">
            <h3 className="mt-4 font-semibold text-base md:text-base">
              $900k Funding Hold Released
            </h3>
            <p className="text-gray-600 text-sm md:text-sm">
              Funds Returned Back
            </p>
          </TextFade>
        </div>

        {/* Card 3 */}
        <div className="group cursor-pointer" data-aos="fade-up-right"
      data-aos-duration="1500">
          <div className="bg-[#fcaeca] relative rounded-xl h-[240px] sm:h-[350px] pt-8 flex flex-col items-start overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
            <img
              src="/screen2.png"
              alt="Shopify Payment 1"
              className="rounded-lg ml-auto scale-75 md:scale-[80%] lg:scale-100 w-[390px] h-[500px] flex absolute top-4 sm:top-32 -right-10 md:-right-16 lg:-right-10 sm:-right-5 -rotate-12 transition-all duration-500 ease-in-out group-hover:top-0"
            />
          </div>

          <TextFade direction="up">
              <h3 className="mt-4 font-semibold text-base md:text-base">
              $900k Funding Hold Released
            </h3>
            <p className="text-gray-600 text-sm md:text-sm">
              Funds Returned Back
            </p>
          </TextFade>
        </div>

        {/* Card 4 */}
        <div className="group cursor-pointer" data-aos="fade-up-left"
      data-aos-duration="1500"> 
          <div className="bg-[#c0e0fc] relative rounded-xl h-[240px] sm:h-[350px] pt-8 flex flex-col items-start overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
            <img
              src="/screen3.png"
              alt="Shopify Payment 1"
              className="rounded-lg ml-auto scale-75 md:scale-[80%] lg:scale-100 w-[390px] h-[500px] flex absolute top-2 sm:top-32 -right-10 md:-right-16 lg:-right-10 sm:-right-5 -rotate-12 transition-all duration-500 ease-in-out group-hover:top-0"
            />
          </div>

          <TextFade direction="up">
            <h3 className="mt-4 font-semibold text-base md:text-base">
              $135,000 Stripe Hold Released
            </h3>
            <p className="text-gray-600 text-sm md:text-sm">
              All Funds Returned
            </p>
          </TextFade>
        </div>
      </div>
    </section>
  );
};
