"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../context/UserContext"; // import the context

const Navbar = () => {
  const router = useRouter();
  const { user, setUser, loading } = useUser(); // get user state from context

  const handleLogout = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/logout`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (res.ok) {
        setUser(null); // update user in context
        router.push("/");
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error("Network error on logout:", err);
    }
  };

  const userLabel = () => {
    if (!user) return "";
    return user.name || user.shopName || user.email || "User";
  };

  return (
    <nav className="bg-[#71873f] text-white px-6 py-3 flex items-center justify-between shadow-md">
      <div className="text-2xl font-extrabold tracking-wide cursor-pointer">
        <Link href="/">AgriSmart</Link>
      </div>

      <div className="hidden md:flex gap-6 text-base font-medium">
        <Link
          href="/"
          className="hover:text-[#d2e2ac] transition-colors duration-200"
        >
          Home
        </Link>
        <Link
          href="/market"
          className="hover:text-[#d2e2ac] transition-colors duration-200"
        >
          Marketplace
        </Link>
        <Link
          href="/recommendation"
          className="hover:text-[#d2e2ac] transition-colors duration-200"
        >
          Recommendation
        </Link>
        <Link
          href="/about"
          className="hover:text-[#d2e2ac] transition-colors duration-200"
        >
          About Us
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="bg-[#abbe99] px-3 py-1 rounded-md text-sm font-semibold cursor-pointer hover:bg-[#cddbb8] transition">
          <select aria-label="Select language">
            <option value="en" className="bg-[#71873f] text-black">
              EN
            </option>
            <option value="hi" className="bg-[#71873f] text-black">
              हिंदी
            </option>
            <option value="pa" className="bg-[#71873f] text-black">
              ਪੰਜਾਬੀ
            </option>
            <option value="hr" className="bg-[#71873f] text-black">
              हरियाणवी
            </option>
            <option value="bh" className="bg-[#71873f] text-black">
              भोजपुरी
            </option>
          </select>
        </div>

        {loading ? (
          <div className="text-sm px-3 py-1">Checking...</div>
        ) : user ? (
          <div className="flex items-center gap-3">
            <div className="text-sm text-right">
              <div className="font-semibold">{userLabel()}</div>
              {user.userType && (
                <div className="text-xs text-[#d2e2ac]">
                  {user.userType.toUpperCase()}
                </div>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="bg-white text-[#71873f] px-3 py-1 rounded-md font-medium hover:bg-gray-100 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link href="/login">
            <button className="bg-white text-[#71873f] px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 shadow-sm transition">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
