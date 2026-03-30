"use client";

import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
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
        md:"px-4 py-4 text-lg w-[200px] h-[45px]",
        lg: "px-4 py-4 text-lg w-[280px] h-[56px]",
        xl: "px-6 py-4 text-lg w-[310px] h-[56px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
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
  ({ className, variant, size, asChild = false, icon, iconAlt = "", iconWidth = 20, iconHeight = 20, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const buttonRef = React.useRef<HTMLButtonElement>(null);
    const textRef = React.useRef<HTMLSpanElement>(null);
    const iconRef = React.useRef<HTMLSpanElement>(null);

    React.useEffect(() => {
      if (variant === "orange" && buttonRef.current && textRef.current) {
        const holdDuration = 0.3;
        const transitionDuration = 2;
        const transitionEase = "sine.inOut";
        const tl = gsap.timeline({ repeat: -1 });

        tl.to(buttonRef.current, {
          backgroundColor: "#283396",
          duration: transitionDuration,
          ease: transitionEase
        });

        tl.to(textRef.current, {
          fontSize: "1.25rem",
          duration: transitionDuration,
          ease: transitionEase
        }, "<");

        if (iconRef.current) {
          tl.to(iconRef.current, {
            rotation: 90,
            duration: transitionDuration,
            ease: transitionEase
          }, "<");
        }

        tl.to({}, { duration: holdDuration });

        tl.to(buttonRef.current, {
          backgroundColor: "#ee962d",
          duration: transitionDuration,
          ease: transitionEase
        });

        tl.to(textRef.current, {
          fontSize: "1.125rem",
          duration: transitionDuration,
          ease: transitionEase
        }, "<");

        if (iconRef.current) {
          tl.to(iconRef.current, {
            rotation: 0,
            duration: transitionDuration,
            ease: transitionEase
          }, "<");
        }

        tl.to({}, { duration: holdDuration });

        return () => {
          tl.kill();
        };
      }
    }, [variant]);

    React.useImperativeHandle(ref, () => buttonRef.current!);

    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={buttonRef as any}
        {...props}
      >
        <span ref={textRef} className="inline-block">
          {children}
        </span>
        {icon && (
          <span ref={iconRef} className="inline-block ml-2">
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
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
