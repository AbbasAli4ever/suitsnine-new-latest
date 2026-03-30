import { useEffect, useRef, useState } from 'react';

export function ScrollRevealText() {
  const textRef = useRef<HTMLDivElement>(null);
  const [fillPercentage, setFillPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!textRef.current) return;

      const element = textRef.current;
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const elementBottom = rect.bottom;
      const viewportHeight = window.innerHeight;

      const elementHeight = element.offsetHeight;
      const startTrigger = viewportHeight;
      const endTrigger = 0;

      let percentage = 0;

      if (elementTop < startTrigger && elementBottom > endTrigger) {
        const visibleStart = Math.max(0, startTrigger - elementTop);
        const visibleEnd = Math.min(elementHeight, endTrigger - elementTop + viewportHeight);
        const visibleHeight = Math.max(0, visibleEnd - visibleStart);

        percentage = (visibleHeight / elementHeight) * 100;
      } else if (elementTop < endTrigger) {
        percentage = 100;
      }

      setFillPercentage(percentage);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const text = "Our team combines legal professionals, compliance specialists, and risk analysts each one chosen for one reason: they've done this before, and they know exactly how to win.";

  return (
    <div ref={textRef} className="relative max-w-5xl mx-auto">
      <div className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-center text-gray-300">
        {text}
      </div>
      <div
        className="absolute top-0 left-0 right-0 text-xl md:text-2xl lg:text-3xl leading-relaxed text-center text-gray-900 font-medium overflow-hidden"
        style={{ width: `${fillPercentage}%` }}
      >
        {text}
      </div>
    </div>
  );
}
