"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const Curtain = ({ children }) => {
  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Step 1: Logo pops in
    tl.fromTo(
      logoRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "back.out(1.7)" }
    );

    // Step 2: Name fades in after logo
    tl.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.3" // start slightly before logo finishes
    );

    // Step 3: Slide the whole curtain away
    tl.to(overlayRef.current, {
      x: "100%",
      duration: 1,
      ease: "power3.inOut",
      delay: 0, // wait 1s after name appears
    });
  }, []);

  return (
    <div className="relative  flex z-[9999] ">
      {/* Curtain Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-[#4d5d2c] flex flex-col items-center justify-center z-50 "
      >
        <h1 ref={logoRef} className="text-white text-6xl font-extrabold mb-2">
          {" "}
          🌱
        </h1>
        <h1 ref={textRef} className="text-white text-4xl font-extrabold">
          AgriSmart
        </h1>
      </div>

      {/* Your actual website */}
      <div>{children}</div>
    </div>
  );
};

export default Curtain;
               