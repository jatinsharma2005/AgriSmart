"use client";

const RecommendationPage = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f0f7eb] to-[#ffffff] flex flex-col items-center px-6 py-16">
      {/* Heading & Tagline */}
      <div className="text-center mb-14">
        <h1 className="text-5xl md:text-6xl font-extrabold text-[#2f3e1e] tracking-tight leading-tight">
          🌱 Personalized Recommendations
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mt-3 font-medium tracking-wide">
          AI-powered suggestions tailored for your farm’s success
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-7xl">
        
        {/* LEFT DIV - Big Image */}
        <div className="h-[80vh] rounded-2xl overflow-hidden shadow-lg">
          <img
            src="recomm_farmer.jpg"
            alt="Farm"
            className="w-full h-full object-cover object-center "
          />
        </div>

        {/* RIGHT DIV - Recommendations */}
        <div className="flex flex-col gap-8 justify-center">
          
          {/* Crops */}
          <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-2xl transition cursor-pointer flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[#2f3e1e] tracking-tight">
                🌱 Best Crops for You
              </h2>
              <p className="text-gray-600 mt-3 text-base leading-relaxed">
                Discover crops perfectly suited for your soil and climate to maximize yield and sustainability.
              </p>
            </div>
            <button className="mt-5 w-fit bg-[#71873f] text-white px-6 py-2 rounded-full hover:bg-[#5c6d32] transition text-sm font-semibold tracking-wide uppercase">
              Learn More →
            </button>
          </div>

          {/* Fertilizers */}
          <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-2xl transition cursor-pointer flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[#2f3e1e] tracking-tight">
                💧 Best Fertilizers for You
              </h2>
              <p className="text-gray-600 mt-3 text-base leading-relaxed">
                Get AI-suggested fertilizers designed to boost crop health and long-term soil fertility.
              </p>
            </div>
            <button className="mt-5 w-fit bg-[#71873f] text-white px-6 py-2 rounded-full hover:bg-[#5c6d32] transition text-sm font-semibold tracking-wide uppercase">
              Explore Options →
            </button>
          </div>

          {/* Seeds */}
          <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-2xl transition cursor-pointer flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[#2f3e1e] tracking-tight">
                🌾 Best Seeds for You
              </h2>
              <p className="text-gray-600 mt-3 text-base leading-relaxed">
                Choose the best quality seeds carefully curated for higher germination and stronger growth.
              </p>
            </div>
            <button className="mt-5 w-fit bg-[#71873f] text-white px-6 py-2 rounded-full hover:bg-[#5c6d32] transition text-sm font-semibold tracking-wide uppercase">
              View Seeds →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RecommendationPage
