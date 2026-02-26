"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const valueAddRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const statsBoxesRef = useRef<HTMLDivElement[]>([]);

  const headlineLetters = "WELCOME ITZFIZZ".split("");

  useGSAP(() => {
    const tl = gsap.timeline();

    // Headline initial load
    tl.to(".initial-headline span", {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.05,
      ease: "power3.out",
    });

    // Stats initial load fade in
    tl.fromTo(
      statsBoxesRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" },
      "-=0.5"
    );

    const letters = lettersRef.current;

    const handleScrollLogic = () => {
      if (!carRef.current || !trackRef.current || !valueAddRef.current) return;

      const maxScroll = window.innerHeight;
      const roadWidth = window.innerWidth;
      const carWidth = window.innerWidth > 768 ? 300 : 150;
      const endX = roadWidth - carWidth;

      const valueRect = valueAddRef.current.getBoundingClientRect();
      const letterOffsets = letters.map(letter => letter.offsetLeft);

      gsap.to(carRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
          pin: trackRef.current,
          anticipatePin: 1,
        },
        x: endX,
        ease: "none",
        onUpdate: function () {
          if (!carRef.current) return;
          const carX = gsap.getProperty(carRef.current, "x") as number;
          const carCenter = carX + carWidth / 2;

          letters.forEach((letter, i) => {
            const letterAbsoluteX = valueRect.left + letterOffsets[i];

            if (carCenter >= letterAbsoluteX) {
              gsap.to(letter, { opacity: 1, duration: 0.2, ease: "power1.inOut", overwrite: "auto" });
            } else {
              gsap.to(letter, { opacity: 0.1, duration: 0.2, ease: "power1.inOut", overwrite: "auto" });
            }
          });

          if (trailRef.current) {
            gsap.set(trailRef.current, { width: carCenter });
          }
        },
      });

      statsBoxesRef.current.forEach((box, i) => {
        gsap.to(box, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: `top+=${400 + i * 200} top`,
            end: `top+=${600 + i * 200} top`,
            scrub: true,
          },
          scale: 1.1,
          boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
          ease: "none",
        });
      });
    };

    setTimeout(handleScrollLogic, 100);

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative h-[250vh] bg-stone-950 text-white overflow-x-hidden">

      {/* TRACK AND ROAD SECTION (Pinned at top) */}
      <div ref={trackRef} className="sticky top-0 h-screen w-full flex items-center justify-center bg-stone-900 overflow-hidden">

        {/* Road Background */}
        <div className="relative w-full h-[300px] md:h-[400px] bg-stone-950 flex items-center border-y border-stone-800 shadow-2xl">

          {/* Decorative Road Lines */}
          <div className="absolute left-0 w-full flex justify-between px-10 opacity-20">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="w-16 h-2 bg-white rounded-full"></div>
            ))}
          </div>

          {/* Car */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={carRef}
            src="/mclaren.png"
            alt="McLaren 720S"
            className="absolute top-1/2 -translate-y-1/2 left-0 w-[150px] md:w-[300px] z-20 drop-shadow-2xl object-contain"
            style={{ filter: "drop-shadow(20px 20px 20px rgba(0,0,0,0.7))" }}
          />

          {/* Trail */}
          <div
            ref={trailRef}
            className="absolute left-0 h-2 bg-emerald-500 z-10 top-1/2 -translate-y-1/2 w-0 shadow-[0_0_15px_rgba(16,185,129,0.5)] rounded-r-full"
          ></div>

          {/* Value Text - Behind car */}
          <div
            ref={valueAddRef}
            className="absolute top-1/2 -translate-y-1/2 w-full px-[5%] flex justify-between z-10 pointer-events-none"
          >
            <div className="flex w-full justify-between items-center text-5xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter opacity-20 text-stone-800 whitespace-nowrap">
              {headlineLetters.map((char, i) => (
                <span
                  key={i}
                  ref={el => {
                    if (el) lettersRef.current[i] = el;
                  }}
                  className="opacity-10 transition-opacity duration-300 relative z-30 font-outline-2 text-transparent bg-clip-text bg-gradient-to-b from-stone-100 to-stone-400"
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Impact Stats */}
        <div
          ref={el => { if (el) statsBoxesRef.current[0] = el; }}
          className="absolute top-[10%] left-[10%] bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-[200px] z-30 opacity-0 transform translate-y-8"
        >
          <div className="text-4xl font-bold text-emerald-400 mb-2">58%</div>
          <div className="text-sm border-t border-white/20 pt-2 text-stone-300">Increase in pick up point use</div>
        </div>

        <div
          ref={el => { if (el) statsBoxesRef.current[1] = el; }}
          className="absolute bottom-[15%] left-[25%] bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-[200px] z-30 opacity-0 transform translate-y-8"
        >
          <div className="text-4xl font-bold text-cyan-400 mb-2">23%</div>
          <div className="text-sm border-t border-white/20 pt-2 text-stone-300">Decrease in customer calls</div>
        </div>

        <div
          ref={el => { if (el) statsBoxesRef.current[2] = el; }}
          className="absolute top-[15%] right-[25%] bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-[200px] z-30 opacity-0 transform translate-y-8"
        >
          <div className="text-4xl font-bold text-yellow-400 mb-2">27%</div>
          <div className="text-sm border-t border-white/20 pt-2 text-stone-300">Performance enhancement</div>
        </div>

        <div
          ref={el => { if (el) statsBoxesRef.current[3] = el; }}
          className="absolute bottom-[10%] right-[10%] bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-[200px] z-30 opacity-0 transform translate-y-8"
        >
          <div className="text-4xl font-bold text-orange-400 mb-2">40%</div>
          <div className="text-sm border-t border-white/20 pt-2 text-stone-300">Engagement boost</div>
        </div>

      </div>

    </div>
  );
}
