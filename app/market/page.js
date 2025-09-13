"use client";

const MarketplacePage = () => {
    const crops = [
  { name: "Wheat", price: "₹2,200/quintal", image: "/wheat.png" },
  { name: "Rice", price: "₹2,800/quintal", image: "/rice.png" },
  { name: "Maize", price: "₹1,900/quintal", image: "/corn.png" },
  { name: "Barley", price: "₹2,100/quintal", image: "/bag.png" },
  { name: "Soybean", price: "₹3,200/quintal", image: "/soyabean.png" },
  { name: "Cotton", price: "₹5,000/quintal", image: "/cotton.png" },
  { name: "Millet", price: "₹2,500/quintal", image: "/millet.png" },
  { name: "Chickpea", price: "₹3,000/quintal", image: "/chickpea.png" },
  { name: "Mustard", price: "₹4,200/quintal", image: "/mustard.png" },
];


  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f0f7eb] to-[#ffffff] px-6 py-16 flex flex-col items-center">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mb-16">
        <h1 className="text-5xl font-extrabold text-[#2f3e1e] mb-4">
          🛒 Smart Marketplace
        </h1>
        <p className="text-gray-600 text-lg">
          Check daily crop prices, explore best deals, and make data-driven decisions for your farm.
        </p>
      </div>

      {/* Market Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10 max-w-6xl w-full">
        {crops.map((crop, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl hover:-translate-y-2 transition transform"
          >
            <img
              src={crop.image}
              alt={crop.name}
              className="w-32 h-32 object-contain mb-4"
            />
            <h2 className="text-2xl font-bold text-[#4d5d2c] mb-2">{crop.name}</h2>
            <p className="text-gray-700 mb-4 font-semibold">{crop.price}</p>
            <button className="bg-[#71873f] text-white px-6 py-2 rounded-full hover:bg-[#5c6d32] transition">
              Buy Now →
            </button>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 text-center">
        <h3 className="text-2xl font-bold text-[#2f3e1e] mb-4">
          Want More Market Insights? 📈
        </h3>
        <p className="text-gray-600 mb-6">
          Get real-time updates and analytics to maximize your profits.
        </p>
        <a
          href="/contact"
          className="bg-[#e0b87e] text-[#2f3e1e] px-8 py-3 rounded-full font-semibold shadow hover:bg-yellow-400 transition"
        >
          Contact Us →
        </a>
      </div>

    </section>
  );
}

export default MarketplacePage
