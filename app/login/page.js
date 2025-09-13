"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";

// Firebase config
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!getApps().length) {
  initializeApp(firebaseConfig);
}
const auth = getAuth();
const provider = new GoogleAuthProvider();

const Login = () => {
  const router = useRouter();
  const { setUser } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [phoneNo, setPhoneNo] = useState("");
  const [location, setLocation] = useState("");
  const [userType, setUserType] = useState("farmer");
  const [shopName, setShopName] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const locationIqKey = process.env.NEXT_PUBLIC_LOCATIONIQ_API_KEY;
  const backendURL = process.env.NEXT_PUBLIC_BACKEND_URL;

  const handleGoogleSignIn = async () => {
    setErrorMsg("");
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const res = await fetch(`${backendURL}/api/check-user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      });

      const data = await res.json();

      if (data.exists) {
        setUser(data.user);
        router.push("/");
      } else {
        setEmail(user.email);
        setShowModal(true);
      }
    } catch (error) {
      console.error("Google login error:", error);
      setErrorMsg("Google login failed.");
    }
  };

  const handleLocationChange = async (e) => {
    const value = e.target.value;
    setLocation(value);
    if (value.length < 3) return setSuggestions([]);

    try {
      const res = await fetch(
        `https://us1.locationiq.com/v1/search.php?key=${locationIqKey}&q=${encodeURIComponent(
          value
        )}&format=json`
      );
      const data = await res.json();
      setSuggestions(data);
    } catch (error) {
      console.error("Location fetch error:", error);
    }
  };

  const handleSelectSuggestion = (place) => {
    setLocation(place.display_name);
    setSuggestions([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await fetch(`${backendURL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        router.push("/");
      } else {
        setErrorMsg(data.error || "Login failed.");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdditionalSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const data = {
      email,
      phoneNo,
      password,
      userType,
      location,
      ...(userType === "merchant" && { shopName, gstNumber }),
    };

    try {
      const res = await fetch(`${backendURL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      const result = await res.json();

      if (res.ok) {
        setUser(result.user);
        setShowModal(false);
        router.push("/");
      } else {
        setErrorMsg(result.error || "Registration failed.");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md space-y-6 border border-gray-200">
        <h2 className="text-3xl font-extrabold text-center text-green-700">
          Login to AgriSmart
        </h2>

        {errorMsg && (
          <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded-lg text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none hover:border-green-300 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none hover:border-green-300 transition"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition duration-300"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link href="/register" className="text-green-600 hover:underline">
              Register
            </Link>
          </p>
        </form>

        {/* Google Button at the Bottom */}
        <div className="mt-4">
          <button
            onClick={handleGoogleSignIn}
            className="flex items-center justify-center gap-3 w-full border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-100 transition duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 533.5 544.3"
              className="w-5 h-5"
            >
              <path
                fill="#4285f4"
                d="M533.5 278.4c0-18.1-1.6-35.3-4.7-52.3H272v99h146.9c-6.3 34.3-25.1 63.3-53.4 82.9v68h86.2c50.4-46.5 81.8-114.9 81.8-197.6z"
              />
              <path
                fill="#34a853"
                d="M272 544.3c72.6 0 133.6-24 178.2-65.1l-86.2-68c-24 16.1-54.7 25.6-92 25.6-70.8 0-130.7-47.7-152.2-111.7h-89.7v69.9C93.9 485 176.5 544.3 272 544.3z"
              />
              <path
                fill="#fbbc04"
                d="M119.8 323.1c-10.4-31-10.4-64.3 0-95.3v-69.9h-89.7C6.3 217.3 0 247.3 0 278.4c0 31.1 6.3 61.1 30.1 95.3l89.7-69.9z"
              />
              <path
                fill="#ea4335"
                d="M272 107.7c39.5 0 75.1 13.6 103.1 40.3l77.4-77.4C405.6 24 346.6 0 272 0 176.5 0 93.9 59.3 50.1 147.8l89.7 69.9c21.5-64 81.4-111.7 152.2-111.7z"
              />
            </svg>
            Sign in with Google
          </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative space-y-4">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              &times;
            </button>
            <h3 className="text-xl font-semibold text-green-700 text-center">
              Complete Registration
            </h3>
            <form onSubmit={handleAdditionalSubmit} className="space-y-4">
              <input
                type="tel"
                placeholder="Phone Number"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none hover:border-green-300 transition"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none hover:border-green-300 transition"
                required
              />
              <div className="relative">
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={handleLocationChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none hover:border-green-300 transition"
                  required
                />
                {suggestions.length > 0 && (
                  <ul className="absolute bg-white border border-gray-300 rounded-lg mt-1 w-full max-h-40 overflow-auto shadow-lg z-20">
                    {suggestions.map((place) => (
                      <li
                        key={place.place_id}
                        onClick={() => handleSelectSuggestion(place)}
                        className="px-4 py-2 hover:bg-green-100 cursor-pointer transition"
                      >
                        {place.display_name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="farmer"
                    checked={userType === "farmer"}
                    onChange={() => setUserType("farmer")}
                    className="form-radio text-green-600 accent-green-500"
                  />
                  Farmer
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="merchant"
                    checked={userType === "merchant"}
                    onChange={() => setUserType("merchant")}
                    className="form-radio text-green-600 accent-green-500"
                  />
                  Merchant
                </label>
              </div>
              {userType === "merchant" && (
                <>
                  <input
                    type="text"
                    placeholder="Shop Name"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none hover:border-green-300 transition"
                    required
                  />
                  <input
                    type="text"
                    placeholder="GST Number"
                    value={gstNumber}
                    onChange={(e) => setGstNumber(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none hover:border-green-300 transition"
                    required
                  />
                </>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition duration-300"
              >
                {loading ? "Registering..." : "Register"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
