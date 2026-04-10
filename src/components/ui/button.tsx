"use client";

import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 rounded-full",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        orange:
          "bg-[#ee962d] text-white shadow-md rounded-full font-semibold overflow-hidden flex-shrink-0 pointer-events-auto",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        md: "px-2 py-4 text-lg w-[200px] h-[45px]",
        lg: "px-4 py-4 text-lg w-[240px] h-[56px]",
        xl: "px-6 py-4 text-lg w-[340px] h-[56px]",

        // ✅ FIXED XXL (responsive + no overflow)
       xxl: "px-2 py-3 text-sm sm:text-base md:text-lg h-[56px] w-full sm:w-[420px] max-w-full sm:max-w-[420px] whitespace-nowrap overflow-hidden text-ellipsis",
sp: "px-2 py-3 text-sm w-[280px] h-[56px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  icon?: string;
  iconAlt?: string;
  iconWidth?: number;
  iconHeight?: number;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      icon,
      iconAlt = "",
      iconWidth = 20,
      iconHeight = 20,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const buttonRef = React.useRef<HTMLButtonElement>(null);
    const textRef = React.useRef<HTMLSpanElement>(null);
    const iconRef = React.useRef<HTMLSpanElement>(null);

    /* ✅ GSAP Animation FIXED */
    React.useEffect(() => {
      if (variant !== "orange") return;
      if (!buttonRef.current || !textRef.current) return;

      const ctx = gsap.context(() => {
        const holdDuration = 0.3;
        const transitionDuration = 2;
        const ease = "sine.inOut";

        const tl = gsap.timeline({ repeat: -1 });

        // 🔵 Animate to blue + scale up
        tl.to(buttonRef.current, {
          backgroundColor: "#283396",
          duration: transitionDuration,
          ease,
        });

        tl.to(
          textRef.current,
          {
            scale: 1.1,
            transformOrigin: "center",
            duration: transitionDuration,
            ease,
          },
          "<"
        );

        if (iconRef.current) {
          tl.to(
            iconRef.current,
            {
              rotation: 90,
              duration: transitionDuration,
              ease,
            },
            "<"
          );
        }

        tl.to({}, { duration: holdDuration });

        // 🟠 Back to orange + normal
        tl.to(buttonRef.current, {
          backgroundColor: "#ee962d",
          duration: transitionDuration,
          ease,
        });

        tl.to(
          textRef.current,
          {
            scale: 1,
            duration: transitionDuration,
            ease,
          },
          "<"
        );

        if (iconRef.current) {
          tl.to(
            iconRef.current,
            {
              rotation: 0,
              duration: transitionDuration,
              ease,
            },
            "<"
          );
        }

        tl.to({}, { duration: holdDuration });
      }, buttonRef);

      return () => ctx.revert();
    }, [variant]);

    React.useImperativeHandle(ref, () => buttonRef.current!);

    return (
      <Comp
        ref={buttonRef as any}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {/* ✅ Prevent layout shift */}
        <span ref={textRef} className="inline-block will-change-transform">
          {children}
        </span>

        {icon && (
          <span ref={iconRef} className="inline-block ml-2 shrink-0">
            <Image
              src={icon}
              alt={iconAlt}
              width={iconWidth}
              height={iconHeight}
            />
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };