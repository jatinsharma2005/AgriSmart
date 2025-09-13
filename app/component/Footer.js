import React from "react"
import Link from "next/link";

const Footer = () => {
    return (
      <div className="mt-[5vw] " >
  <footer className="bg-[#4d5d2c] text-white mt-16 rounded-t-2xl shadow-inner">
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
      
      {/* Logo / Title */}
      <div>
        <h2 className="text-3xl font-extrabold tracking-wide">🌱 AgriSmart</h2>
        <p className="mt-3 text-sm leading-relaxed text-gray-300">
          Empowering small farmers with <span className="font-semibold text-[#e0b87e]"> smart advisory solutions </span>  
          for crops, soil, and markets.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold border-b-2 border-[#e0b87e] inline-block pb-1">
          Quick Links
        </h3>
        <ul className="mt-4 space-y-2 text-sm">
          <li>
            <a href="/" className="hover:text-[#e0b87e] transition">Home</a>
          </li>
          <li>
            <Link href="/market" className="hover:text-[#e0b87e] transition">Marketplace</Link>
          </li>
          <li>
            <Link href="/recommendation" className="hover:text-[#e0b87e] transition">Recommendation</Link>
          </li>
          <li>
            <a href="/about" className="hover:text-[#e0b87e] transition">About Us</a>
          </li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="text-lg font-semibold border-b-2 border-[#e0b87e] inline-block pb-1">
          Contact
        </h3>
        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex items-center gap-2">
            <span>📧</span> support@agrismart.com
          </li>
          <li className="flex items-center gap-2">
            <span>📞</span> +91 98765 43210
          </li>
          <li className="flex items-center gap-2">
            <span>📍</span> New Delhi, India
          </li>
        </ul>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="bg-[#3b4722] text-center py-4 text-sm text-gray-300">
      © 2025 <span className="font-semibold text-white">AgriSmart</span>. All rights reserved.
    </div>
  </footer>
</div>

    )
}

export default Footer