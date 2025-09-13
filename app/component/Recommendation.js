"use client"

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const Recommendation = () => {

   const sectionRef = useRef(null);

  useEffect(() => {
    gsap.to(sectionRef.current, {
      x: "0%",        // final position
      opacity: 1,     // optional fade-in
      duration: 1.6,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: sectionRef.current,  // element that triggers animation
        start: "top 80%",             // when top of element hits 80% of viewport
        once : true, // play only once
      },
    });
  }, []);

  return (
    <div ref={sectionRef} className="transform translate-x-[100%] opacity-0">
      <section className="bg-gradient-to-r from-[#f1f8eb] to-[#ffffff] rounded-3xl shadow-xl px-10 py-14 mt-12 flex flex-col md:flex-row items-center gap-12">

        {/* Left Side - Text */}
        <div className="flex-1 text-center md:text-left">
      <h2 className="text-4xl font-extrabold text-[#2f3e1e] leading-tight">
        🌱 Smart Recommendations
      </h2>
      <p className="mt-4 text-lg text-gray-700 leading-relaxed">
        Get personalized suggestions for the 
        <span className="text-[#71873f] font-semibold"> best crops, fertilizers, and seeds</span>, 
        tailored to your <span className="font-medium">soil</span> and <span className="font-medium">weather</span> conditions.  
        Make farming smarter and more profitable with <span className="font-medium">data-driven insights</span>.
      </p>

      {/* CTA Button */}
      <div className="mt-8">
        <Link
          href="/recommendation"
          className="inline-block bg-[#71873f] text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md hover:bg-[#5c6d32] transition duration-300 ease-in-out"
        >
          Know More →
        </Link>
      </div>
    </div>

    {/* Right Side - Image */}
    <div className="flex-1 flex justify-center">
      <img
        src="/recomm.jpg"
        alt="Recommendation"
        className="w-[65vw] h-[60vh] md:w-[28vw] md:h-[40vh] object-cover rounded-2xl shadow-lg"
      />
    </div>
  </section>
</div>

    )
}

export default Recommendation

