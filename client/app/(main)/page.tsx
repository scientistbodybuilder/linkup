import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link"

const LandingPage: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <div className="w-11/12 xl:w-10/12 h-full grid grid-rows-2 md:grid-cols-2 md:grid-rows-1 gap-4 place-items-center">

        <div className="w-10/12 md:w-10/12 xl:w-8/12 h-full flex flex-col justify-center items-center gap-3 md:gap-6 xl:gap-10">
          <h1 className="text-xl md:text-2xl xl:text-4xl text-gray-600 font-semibold">Elevate your business with a flood of glowing customer reviews!</h1>
          <h3 className="text-lg md:text-xl xl:text-xl text-gray-500 font-medium">With NFC technology, our cards  seamlessly bridge the gap between satisfied customers and your review site</h3>
          <Button className="px-3 py-3 md:py-6 xl:py-8 xl:px-4 text-lg md:text-2xl xl:text-3xl" variant="outline"><Link href="/">Get Started</Link></Button>
        </div>

        <div className="w-10/12 md:w-full h-full flex justify-center items-center">
          <img src="/LinkUp-card.png" alt="Sample Card" className="w-full h-auto object-cover" />
        </div>

      </div>
    </div>)
}
//className="bg-blue-500 text-white px-4 py-2 rounded-xl font-semibold text-lg md:text-2xl xl:text-3xl cursor-pointer hover:bg-blue-600"

export default LandingPage