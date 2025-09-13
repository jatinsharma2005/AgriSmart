"use client"

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const Marketplace = () => {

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
       <div ref={sectionRef}  className="transform translate-x-[-100%] opacity-0">
  <section className="bg-gradient-to-r from-[#f0f7eb] to-[#fafdf9] rounded-3xl shadow-xl px-10 py-14 mt-[10vw] flex flex-col md:flex-row items-center gap-12">
    
    {/* Left Side - Image */}
    <div className="flex-1 flex justify-center">
      <img
        src="/market.jpg"
        alt="Marketplace"
        className="w-[65vw] h-[60vh] md:w-[28vw] md:h-[40vh] object-cover rounded-2xl shadow-lg"
      />
    </div>

    {/* Right Side - Text */}
    <div className="flex-1 text-center md:text-left">
      <h2 className="text-4xl font-extrabold text-[#2f3e1e] leading-tight">
        🛒 Smart Marketplace
      </h2>
      <p className="mt-4 text-lg text-gray-700 leading-relaxed">
        Stay updated with <span className="text-[#71873f] font-semibold"> daily crop prices </span> 
        and get the best deals for your produce.  
        Empower your farming journey with <span className="font-medium">transparent</span> 
        and <span className="font-medium">reliable</span> market insights.
      </p>

      {/* Explore Button */}
      <div className="mt-8">
        <Link
          href="/market"
          className="inline-block bg-[#71873f] text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md hover:bg-[#5c6d32] transition duration-300 ease-in-out"
        >
          Explore More →
        </Link>
      </div>
    </div>
  </section>
</div>

    )
}

export default Marketplace