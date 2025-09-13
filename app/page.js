import React from "react"
import Hero from "./component/Hero"
import Soil from "./component/Soil"
import Marketplace from "./component/Marketplace"
import Recommendation from "./component/Recommendation"

import Curtain from "./component/Curtain"





const page = () => {
    return (
        <div className="min-h-screen w-full bg-[#fcfbee] pt-1 relative overflow-hidden font-['inter']  ">
            <Curtain>           
            <Hero/>
            <Soil/>
            <Marketplace/>
            <Recommendation/>
            
            </Curtain>
        </div>
    )
}

export default page

