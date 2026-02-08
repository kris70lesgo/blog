'use client';

import { useEffect, useState } from "react";
import Image from "next/image";

export function HeroPortfolio() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }) + " IST"
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full bg-white min-h-screen flex flex-col items-center pt-24 pb-20 overflow-hidden">
      <div className="relative max-w-[720px] mx-auto px-6 flex flex-col items-center text-center">

        {/* Portrait + overlapping name */}
        <div className="relative w-[220px] h-[280px] md:w-[260px] md:h-[330px] mx-auto overflow-visible">
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src="/ahs.png"
              alt="Agastya Khati"
              fill
              className="object-cover object-[center_15%] grayscale portrait-enhance"
              priority
            />
            {/* Subtle gradient fade at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[35%] pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,1) 100%)',
              }}
            />
          </div>

          {/* Name — overlaps bottom of image */}
          <h1 className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-extrabold tracking-tight text-neutral-900 leading-[1.05] whitespace-nowrap text-[clamp(2rem,5.5vw,3.5rem)] z-10">
            Agastya Khati
          </h1>
        </div>

        {/* Metadata line */}
        <p className="mt-12 text-xs text-neutral-400 tracking-wide font-light">
          /əˈɡʌstjə ˈkʰɑːtiː/ &nbsp;•&nbsp; noun &nbsp;•&nbsp; {time}
        </p>

        {/* Body paragraphs */}
        <div className="mt-10 md:mt-14 max-w-[520px] space-y-6 text-left">
          <p className="text-base md:text-lg text-neutral-600 leading-[1.7] font-light">
            a computer science student and{" "}
            <span className="underline underline-offset-4 decoration-neutral-300 text-neutral-900 font-normal">
              AI policy researcher
            </span>{" "}
            with deep interest across compute governance, safety, and strategic competition.
          </p>

          <p className="text-base md:text-lg text-neutral-600 leading-[1.7] font-light">
            a{" "}
            <span className="underline underline-offset-4 decoration-neutral-300 text-neutral-900 font-normal">
              builder
            </span>{" "}
            who bridges technical systems with institutional governance to navigate the transition to more capable AI responsibly.
          </p>
        </div>
      </div>

      <style jsx>{`
        .portrait-enhance {
          filter: contrast(1.2) brightness(1.05) saturate(0);
        }
      `}</style>
    </section>
  );
}
