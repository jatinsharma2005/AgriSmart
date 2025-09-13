import React from "react";

const Hero = () => {
  const weatherData = [
    { day: "Mon", temp: "32°C", icon: "/sun.png" },
    { day: "Tue", temp: "30°C", icon: "/cloudy.png" },
    { day: "Wed", temp: "28°C", icon: "/rain.png" },
    { day: "Thu", temp: "31°C", icon: "/sun.png" },
    { day: "Fri", temp: "29°C", icon: "/cloudy.png" },
    { day: "Sat", temp: "27°C", icon: "/rain.png" },
    { day: "Sun", temp: "30°C", icon: "/sun.png" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="upper h-[60vh] flex items-center justify-between px-12 bg-gradient-to-r from-[#4d6b32] via-[#71873f] to-[#abbe99] rounded-b-3xl shadow-xl mt-[0.2vw] ">
        {/* Left content */}
        <div className="text-white max-w-xl">
          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight drop-shadow-lg  ">
            🌱 Soil Health
            <span className="block text-yellow-400 mt-2 ml-[6.5vw] ">
              Dashboard
            </span>
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium opacity-95  ml-[6.5vw]">
            Monitor, upload, and track your soil condition <br /> in real time
            with smart insights.
          </p>
          <button className="mt-6  ml-[6.5vw] bg-yellow-400 hover:bg-yellow-500 text-green-900 font-bold px-6 py-3 rounded-lg shadow-lg transition">
            Get Started
          </button>
        </div>

        {/* Right image */}
        <div className="hidden md:flex h-[50vh] w-[50%] items-center justify-center relative">
          <img
            src="/farmer.jpg"
            alt="Farmer"
            className="h-full w-full object-cover rounded-2xl shadow-2xl border-4 border-white"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
        </div>
      </div>

      {/* Weather Forecast */}
      <section className="  bg-white rounded-xl p-8 w-[90vw] max-w-6xl  mx-auto mt-12 shadow-lg">
        <h1 className="text-[#4d6b32] font-bold text-3xl mb-6 text-center">
          🌤️ 7-Day Weather Forecast
        </h1>

        <div className=" relative x-30 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-6 text-center">
          {weatherData.map((day, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-gradient-to-b from-[#a0b68d] to-[#c7dab5] rounded-xl shadow p-4 hover:shadow-md transition"
            >
              <h2 className="text-[#4d6b32] font-semibold">{day.day}</h2>
              <img src={day.icon} alt={day.day} className="w-12 h-12 my-2" />
              <p className="text-[#4d6b32] font-bold">{day.temp}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Hero;

{
  /* <section className="bg-green-100 rounded-2xl shadow-md p-6 max-w-4xl mx-auto my-10">
      <h2 className="text-2xl font-bold text-green-900 mb-4">🌤️ Weather Forecast</h2>

      {/* Today’s Forecast */
}
//   <div className="flex justify-between items-center bg-white rounded-xl p-4 shadow">
//     <div>
//       <p className="text-lg font-semibold text-green-800">Today</p>
//       <p className="text-sm text-gray-500">Sunny with mild winds</p>
//     </div>
//     <div className="text-center">
//       <p className="text-3xl font-bold text-yellow-500">32°C</p>
//       <p className="text-sm text-gray-500">Feels like 34°C</p>
//     </div>
//   </div>

{
  /* Next 3 Days */
}
//   <div className="grid grid-cols-3 gap-4 mt-6">
//     <div className="bg-white rounded-xl p-4 text-center shadow">
//       <p className="font-semibold text-green-800">Tomorrow</p>
//       <p className="text-yellow-500 text-2xl">☀️</p>
//       <p className="text-gray-600">31°C</p>
//     </div>
//     <div className="bg-white rounded-xl p-4 text-center shadow">
//       <p className="font-semibold text-green-800">Wed</p>
//       <p className="text-blue-500 text-2xl">🌧️</p>
//       <p className="text-gray-600">28°C</p>
//     </div>
//     <div className="bg-white rounded-xl p-4 text-center shadow">
//       <p className="font-semibold text-green-800">Thu</p>
//       <p className="text-yellow-500 text-2xl">⛅</p>
//       <p className="text-gray-600">30°C</p>
//     </div>
//   </div>
// </section> */}
