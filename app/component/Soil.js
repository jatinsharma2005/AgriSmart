import React from "react"

const Soil = () => {
    return (
        <div className="h-[100vh] w-[100vw]">
  {/* KPI Section */}
  <div className="flex items-center justify-center gap-8 p-10 mt-[4vw]">
    {/* Avg Soil Health */}
    <div className="relative h-[180px] w-[260px] rounded-2xl bg-white flex items-center justify-between shadow-lg border border-green-200 p-6">
      <div>
        <h1 className="font-bold text-lg text-gray-700">Avg Soil Health</h1>
        <p className="font-extrabold text-2xl text-green-700 mt-2">75%</p>
      </div>
      <div className="h-12 w-12">
        <img src="/soil.png" alt="soil" className="h-full w-full object-contain" />
      </div>
    </div>

    {/* Water Usage */}
    <div className="relative h-[180px] w-[260px] rounded-2xl bg-white flex items-center justify-between shadow-lg border border-blue-200 p-6">
      <div>
        <h1 className="font-bold text-lg text-gray-700">Water Usage</h1>
        <p className="font-extrabold text-2xl text-blue-600 mt-2">3,200L</p>
      </div>
      <div className="h-12 w-12">
        <img src="/water-drop.png" alt="water" className="h-full w-full object-contain" />
      </div>
    </div>

    {/* Avg Crop Health */}
    <div className="relative h-[180px] w-[260px] rounded-2xl bg-white flex items-center justify-between shadow-lg border border-green-200 p-6">
      <div>
        <h1 className="font-bold text-lg text-gray-700">Avg Crop Health</h1>
        <p className="font-extrabold text-2xl text-green-700 mt-2">91%</p>
      </div>
      <div className="h-12 w-12">
        <img src="/wheat.png" alt="wheat" className="h-full w-full object-contain" />
      </div>
    </div>

    {/* Irrigation */}
    <div className="relative h-[180px] w-[260px] rounded-2xl bg-white flex items-center justify-between shadow-lg border border-yellow-200 p-6">
      <div>
        <h1 className="font-bold text-lg text-gray-700">Irrigation Schedule</h1>
        <p className="font-extrabold text-2xl text-yellow-600 mt-2">After 5pm</p>
      </div>
      <div className="h-12 w-12">
        <img src="/irrigation.png" alt="irrigation" className="h-full w-full object-contain" />
      </div>
    </div>
  </div>

  {/* Detailed Section */}
  <div className="flex flex-wrap gap-8 justify-center mt-10">
    {/* Soil Health */}
    <div className="p-6 bg-white rounded-2xl shadow-lg w-[40vw] min-w-[300px] border border-green-200">
      <h2 className="font-bold text-2xl mb-6 text-[#71873f] text-center">
        🌱 Soil Health
      </h2>
      <div className="grid grid-cols-2 gap-6">
        {/* Camera */}
        <div className="w-full h-[15vw] bg-gray-50 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#71873f] hover:bg-green-50 cursor-pointer transition">
          <span className="text-[#71873f] font-semibold">📷 Camera</span>
        </div>
        {/* Upload */}
        <div className="relative w-full h-[15vw] rounded-xl overflow-hidden border-2 border-[#71873f]">
          <img src="/soil.jpg" alt="Soil" className="h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-yellow-400 px-3 py-1 rounded-md shadow font-bold text-green-900 hover:bg-yellow-500 transition">
              Upload Image
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* Crop Health */}
    <div className="p-6 bg-white rounded-2xl shadow-lg w-[40vw] min-w-[300px] border border-green-200">
      <h2 className="font-bold text-2xl mb-6 text-[#71873f] text-center">
        🌾 Crop Health
      </h2>
      <div className="grid grid-cols-2 gap-6">
        {/* Camera */}
        <div className="w-full h-[15vw] bg-gray-50 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#71873f] hover:bg-green-50 cursor-pointer transition">
          <span className="text-[#71873f] font-semibold">📷 Camera</span>
        </div>
        {/* Upload */}
        <div className="relative w-full h-[15vw] rounded-xl overflow-hidden border-2 border-[#71873f]">
          <img src="/crop.jpg" alt="Crop" className="h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-yellow-400 px-3 py-1 rounded-md shadow font-bold text-green-900 hover:bg-yellow-500 transition">
              Upload Image
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Crop Status */}
  <div className="crop_status mt-16 px-[10vw] relative z-1 ">
    <section className="bg-gray-50 px-6 py-8  rounded-2xl shadow-md">
      <h2 className="text-2xl font-extrabold text-[#71873f] mb-6">
        🌱 Crop Status
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Wheat */}
        <div className="bg-white rounded-xl p-5 shadow border border-green-200">
          <h3 className="text-lg font-semibold text-[#71873f]">Wheat</h3>
          <p className="text-gray-600 mt-2">Growth Stage: <span className="font-medium">Vegetative</span></p>
          <p className="text-gray-600">Health: <span className="font-medium text-green-600">Good</span></p>
        </div>

        {/* Rice */}
        <div className="bg-white rounded-xl p-5 shadow border border-yellow-200">
          <h3 className="text-lg font-semibold text-[#71873f]">Rice</h3>
          <p className="text-gray-600 mt-2">Growth Stage: <span className="font-medium">Reproductive</span></p>
          <p className="text-gray-600">Health: <span className="font-medium text-yellow-600">Moderate</span></p>
        </div>

        {/* Maize */}
        <div className="bg-white rounded-xl p-5 shadow border border-red-200">
          <h3 className="text-lg font-semibold text-[#71873f]">Maize</h3>
          <p className="text-gray-600 mt-2">Growth Stage: <span className="font-medium">Harvest</span></p>
          <p className="text-gray-600">Health: <span className="font-medium text-red-600">Poor</span></p>
        </div>
      </div>
    </section>
  </div>
</div>

    )
}

export default Soil