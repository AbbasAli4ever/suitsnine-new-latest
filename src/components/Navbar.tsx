"use client";

import React, { useState } from "react";
import Link from "next/link";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Our Results", href: "/#results" },
  { label: "About Us", href: "/#aboutus" },
  { label: "Contact Us", href: "https://api.whatsapp.com/send?phone=447848102776" },
];

export const Navbar = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navbar (xl and above) */}
      <nav className="hidden xl:flex fixed top-6 px-4 justify-between items-center left-1/2 -translate-x-1/2 z-50 w-[1148px] max-w-[calc(100%-2rem)] h-[66px] bg-[#ffffffb2] rounded-[5555px] overflow-hidden border-b [border-bottom-style:solid] border-[#0000000d] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center">
          <img
            className="relative w-full h-[31.53px]"
            alt="Suitsnine"
            src="/logo.svg"
          />
        </Link>

        {/* Navigation Items */}
        <div className="inline-flex items-center justify-center">
          {navigationItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="inline-flex items-start gap-1.5 px-4 py-0 relative flex-[0_0_auto] hover:opacity-70 transition-opacity"
            >
              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-headings text-sm text-center tracking-[0] leading-[normal]">
                {item.label}
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center justify-center gap-2">
          <Link href="https://api.whatsapp.com/send?phone=447848102776"
            target="_blank"
            rel="noopener noreferrer">
            <button className="relative p-[2px] rounded-[99px] bg-[linear-gradient(90deg,#1F2C8F,#EE952D)] hover:opacity-90 transition-opacity">
              <span className="block rounded-[99px] bg-white px-4 py-2.5 text-black font-semibold text-base font-inter">
                Let Us Help You
              </span>
            </button>
          </Link>
        </div>
      </nav>

      {/* Mobile Navbar (below xl) */}
      <nav className="xl:hidden fixed top-6 flex pl-2 pr-3 justify-between items-center left-1/2 bg-[#ffffffb2] rounded-full -translate-x-1/2 z-50 w-full max-w-[calc(100%-2rem)] h-[66px] overflow-visible backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] border-b [border-bottom-style:solid] border-[#0000000d] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
        {/* Hamburger Icon */}
        <div className="flex gap-1">


          {/* Logo */}
          <Link href="/" className="flex items-center" onClick={closeMenu}>
            <img
              className="h-[28px] sm:h-[31.53px]"
              alt="Suitsnine"
              src="/logo.svg"
            />
          </Link>
        </div>

        {/* CTA Button */}

        <button
          onClick={toggleMenu}
          className="flex items-center justify-center w-8 h-8 hover:opacity-70 transition-opacity"
          aria-label="Toggle menu"
        >
          <img
            src="/Vector.svg"
            alt="Menu"
            className="w-5 h-5"
          />
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="xl:hidden fixed inset-0 bg-black/20 z-40 backdrop-blur-sm"
            onClick={closeMenu}
          />

          {/* Menu */}
          <div className="xl:hidden fixed top-[90px] left-1/2 -translate-x-1/2 z-50 w-full max-w-[calc(100%-2rem)] bg-white rounded-[24px] shadow-lg overflow-hidden">
            <div className="flex flex-col py-2">
              {navigationItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  onClick={closeMenu}
                  className="px-6 py-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="[font-family:'Inter',Helvetica] font-medium text-headings text-base">
                    {item.label}
                  </div>
                </Link>

              ))}

            </div>
            <div className="flex justify-center py-2">
              <Link
                href="https://api.whatsapp.com/send?phone=447848102776"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}>
                <button className="relative p-[2px] rounded-[99px] bg-[linear-gradient(90deg,#1F2C8F,#EE952D)] hover:opacity-90 transition-opacity">
                  <span className="block rounded-[99px] bg-[#f0f3ff] px-3 py-2 sm:px-4 sm:py-2.5 text-black font-semibold text-sm sm:text-base font-inter whitespace-nowrap">
                    Let Us Help You
                  </span>
                </button>

              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
};
