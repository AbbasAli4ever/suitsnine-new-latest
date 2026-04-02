"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";

const reviewsRow1 = [
  {
    text: "Stripe held $135,000 of our operating capital with zero explanation. Suitsnine had it back in 12 days. I genuinely didn't believe it was possible until I saw it happen.",
    role: "E-commerce Brand Owner",
    meta: "Stripe | $135,000 Released",
  },
  {
    text: "We spent two months fighting Shopify on our own. Emails. Tickets. Nothing. Suitsnine resolved a $550,000 hold in three weeks. I wish we'd called them on day one.",
    role: "DTC Founder",
    meta: "Shopify Payments | $550,000 Released",
  },
  {
    text: "PayPal froze $100,000 right before our biggest restock of the year. Suitsnine stepped in, handled everything, and had the full amount back in 15 days.",
    role: "Online Retailer",
    meta: "PayPal | $100,000 Released",
  },
  {
    text: "What sold me was the Power of Attorney process — completely transparent, clearly scoped, nothing hidden. These are professionals. Our $220,000 was back within 24 days.",
    role: "SaaS Business Owner",
    meta: "Checkout.com | $220,000 Released | 24 Days",
  },
];

const reviewsRow2 = [
  {
    text: "What sold me was the Power of Attorney process — completely transparent, clearly scoped, nothing hidden. These are professionals. Our $220,000 was back within 24 days.",
    role: "SaaS Business Owner",
    meta: "Checkout.com | $220,000 Released | 24 Days",
  },
  {
    text: "We spent two months fighting Shopify on our own. Emails. Tickets. Nothing. Suitsnine resolved a $550,000 hold in three weeks. I wish we'd called them on day one.",
    role: "DTC Founder",
    meta: "Shopify Payments | $550,000 Released",
  },
  {
    text: "PayPal froze $100,000 right before our biggest restock of the year. Suitsnine stepped in, handled everything, and had the full amount back in 15 days.",
    role: "Online Retailer",
    meta: "PayPal | $100,000 Released",
  },
  {
    text: "What sold me was the Power of Attorney process — completely transparent, clearly scoped, nothing hidden. These are professionals. Our $220,000 was back within 24 days.",
    role: "SaaS Business Owner",
    meta: "Checkout.com | $220,000 Released | 24 Days",
  },
];
const ReviewSection = () => {
  const x1 = useMotionValue(0);
  const x2 = useMotionValue(0);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);
  const x2Initialized = useRef(false);

  // duplicate for seamless loop
  const loopRow1 = [...reviewsRow1, ...reviewsRow1];
  const loopRow2 = [...reviewsRow2, ...reviewsRow2];

  useAnimationFrame((_, delta) => {
    const speed = isHovered.current ? 0.02 : 0.06; // px per ms

    if (row1Ref.current) {
      const halfWidth = row1Ref.current.scrollWidth / 2;
      let next = x1.get() - speed * delta;
      if (next <= -halfWidth) next += halfWidth;
      x1.set(next);
    }

    if (row2Ref.current) {
      const halfWidth = row2Ref.current.scrollWidth / 2;
      if (!x2Initialized.current) {
        x2.set(-halfWidth);
        x2Initialized.current = true;
      }
      let next = x2.get() + speed * delta;
      if (next >= 0) next -= halfWidth;
      x2.set(next);
    }
  });

  return (
    <section className="md:py-20 py-10 bg-white overflow-hidden" >
      <div className="max-w-6xl mx-auto px-6 text-center" data-aos="fade-up" aos-duration="700">
        <div className="mb-4">
            {" "}
            <span className="text-[#EF962C] md:text-[16px] text-[14px] font-semibold bg-[#fef5ea] px-4 py-1 border-2 border-solid border-[#EF962C] rounded-[20px]">
              Client Reviews
            </span>
          </div>

        <h1 className="text-[25px] md:text-[44.25px] leading-[44px] font-bold text-[#00021D]">
              Don't Take Our Word For It.
            </h1>
            <h2
              className="lg:text-[56px] leading-[110%] text-[36px] font-bold italic bg-gradient-to-r from-[#1447E6] to-[#B039CE] bg-clip-text text-transparent"
              style={{ fontFamily: '"Times New Roman", serif' }}
            >
              Take Theirs.
            </h2>
      </div>

      {/* Continuous Slider */}
      <div
        className="mt-12"
        onMouseEnter={() => { isHovered.current = true; }}
        onMouseLeave={() => { isHovered.current = false; }}
      >
      <div className="relative">
        <motion.div
          ref={row1Ref}
          className="flex gap-6 w-max px-6"
          style={{ x: x1 }}
        >
          {loopRow1.map((review, i) => (
            <div
              key={i}
              className="bg-[#F5F9FF] rounded-[17px] p-6 min-w-[493px] max-w-sm"
            >
              {/* Stars */}
              <div className="flex mb-4" >
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-orange-400 me-1">
                    <svg
                      width="16"
                      height="15"
                      viewBox="0 0 16 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7.34123 0.903228C7.3718 0.841463 7.41902 0.789472 7.47757 0.753122C7.53613 0.716772 7.60367 0.69751 7.67259 0.69751C7.7415 0.69751 7.80905 0.716772 7.8676 0.753122C7.92615 0.789472 7.97338 0.841463 8.00395 0.903228L9.61541 4.16731C9.72157 4.38215 9.87827 4.56802 10.0721 4.70896C10.2659 4.84991 10.491 4.94172 10.7281 4.97653L14.3319 5.50391C14.4002 5.51381 14.4643 5.54261 14.5171 5.58707C14.5699 5.63152 14.6091 5.68986 14.6305 5.75547C14.6518 5.82109 14.6544 5.89137 14.6379 5.95836C14.6213 6.02535 14.5864 6.08638 14.537 6.13455L11.9308 8.67242C11.7589 8.83992 11.6303 9.04667 11.556 9.27489C11.4818 9.50311 11.4641 9.74595 11.5045 9.98252L12.1198 13.5682C12.1319 13.6364 12.1245 13.7067 12.0985 13.771C12.0726 13.8352 12.0291 13.8909 11.973 13.9316C11.9169 13.9724 11.8505 13.9965 11.7814 14.0013C11.7122 14.0061 11.6431 13.9914 11.5819 13.9588L8.36042 12.2651C8.14815 12.1536 7.91199 12.0954 7.67224 12.0954C7.43249 12.0954 7.19632 12.1536 6.98405 12.2651L3.76323 13.9588C3.70207 13.9912 3.63305 14.0058 3.56403 14.0009C3.495 13.996 3.42874 13.9718 3.37277 13.9311C3.31681 13.8904 3.27339 13.8348 3.24746 13.7707C3.22152 13.7065 3.21411 13.6364 3.22607 13.5682L3.84066 9.98322C3.88126 9.74654 3.86367 9.50354 3.78941 9.27518C3.71516 9.04682 3.58646 8.83995 3.41443 8.67242L0.808184 6.13524C0.758371 6.08713 0.723072 6.026 0.706308 5.9588C0.689544 5.89161 0.69199 5.82106 0.713365 5.75518C0.734741 5.68931 0.774188 5.63077 0.827213 5.58622C0.880237 5.54167 0.944707 5.51291 1.01328 5.50322L4.61639 4.97653C4.85376 4.94199 5.07917 4.8503 5.27324 4.70934C5.46731 4.56837 5.62422 4.38236 5.73046 4.16731L7.34123 0.903228Z"
                        fill="#EE962D"
                        stroke="#EE962D"
                        strokeWidth="1.3952"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                ))}
              </div>

              <p className="text-[#364153] text-[15px] font-normal leading-[24px]">
                "{review.text}"
              </p>

              <div className="mt-4">
                <p className="font-semibold text-[#00021D] text-[13px]">
                  {review.role}
                </p>
                <p className="text-[11px] font-normal text-[#00021D]">{review.meta}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mt-8 relative">
        <motion.div
          ref={row2Ref}
          className="flex gap-6 w-max px-6"
          style={{ x: x2 }}
        >
          {loopRow2.map((review, i) => (
            <div
              key={i}
              className="bg-[#F5F9FF] rounded-[17px] p-6 min-w-[493px] max-w-sm"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-orange-400 me-1">
                   <svg
                      width="16"
                      height="15"
                      viewBox="0 0 16 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7.34123 0.903228C7.3718 0.841463 7.41902 0.789472 7.47757 0.753122C7.53613 0.716772 7.60367 0.69751 7.67259 0.69751C7.7415 0.69751 7.80905 0.716772 7.8676 0.753122C7.92615 0.789472 7.97338 0.841463 8.00395 0.903228L9.61541 4.16731C9.72157 4.38215 9.87827 4.56802 10.0721 4.70896C10.2659 4.84991 10.491 4.94172 10.7281 4.97653L14.3319 5.50391C14.4002 5.51381 14.4643 5.54261 14.5171 5.58707C14.5699 5.63152 14.6091 5.68986 14.6305 5.75547C14.6518 5.82109 14.6544 5.89137 14.6379 5.95836C14.6213 6.02535 14.5864 6.08638 14.537 6.13455L11.9308 8.67242C11.7589 8.83992 11.6303 9.04667 11.556 9.27489C11.4818 9.50311 11.4641 9.74595 11.5045 9.98252L12.1198 13.5682C12.1319 13.6364 12.1245 13.7067 12.0985 13.771C12.0726 13.8352 12.0291 13.8909 11.973 13.9316C11.9169 13.9724 11.8505 13.9965 11.7814 14.0013C11.7122 14.0061 11.6431 13.9914 11.5819 13.9588L8.36042 12.2651C8.14815 12.1536 7.91199 12.0954 7.67224 12.0954C7.43249 12.0954 7.19632 12.1536 6.98405 12.2651L3.76323 13.9588C3.70207 13.9912 3.63305 14.0058 3.56403 14.0009C3.495 13.996 3.42874 13.9718 3.37277 13.9311C3.31681 13.8904 3.27339 13.8348 3.24746 13.7707C3.22152 13.7065 3.21411 13.6364 3.22607 13.5682L3.84066 9.98322C3.88126 9.74654 3.86367 9.50354 3.78941 9.27518C3.71516 9.04682 3.58646 8.83995 3.41443 8.67242L0.808184 6.13524C0.758371 6.08713 0.723072 6.026 0.706308 5.9588C0.689544 5.89161 0.69199 5.82106 0.713365 5.75518C0.734741 5.68931 0.774188 5.63077 0.827213 5.58622C0.880237 5.54167 0.944707 5.51291 1.01328 5.50322L4.61639 4.97653C4.85376 4.94199 5.07917 4.8503 5.27324 4.70934C5.46731 4.56837 5.62422 4.38236 5.73046 4.16731L7.34123 0.903228Z"
                        fill="#EE962D"
                        stroke="#EE962D"
                        strokeWidth="1.3952"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                ))}
              </div>

              <p className="text-[#364153] text-[15px] font-normal leading-[24px]">
                "{review.text}"
              </p>

              <div className="mt-4">
                <p className="font-semibold text-[#00021D] text-[13px]">
                  {review.role}
                </p>
                <p className="text-[11px] font-normal text-[#00021D]">{review.meta}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default ReviewSection;
