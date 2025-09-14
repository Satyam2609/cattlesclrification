'use client'
import Image from "next/image"
import dynamic from "next/dynamic"

// AliceCarousel ko dynamically load karna best hai Next.js me
const AliceCarousel = dynamic(() => import("react-alice-carousel"), {
  ssr: false,
});
import "react-alice-carousel/lib/alice-carousel.css";

export default function ExplainSection() {
  const data = [
    { images: "/grasseating.png" },
    { images: "/grasseaating1.png" },
    { images: "/grasseating2.png" }
  ];

  // Carousel items banane ke liye map karna
  const items = data.map((item, index) => (
    <div key={index} className="relative w-full h-screen">
      <img
        src={item.images}
        alt={`slide-${index}`}
        className="w-full h-screen object-cover"
      />
    </div>
  ));

  return (
    <div className="relative w-full h-screen">

      {/* Carousel Background */}
      <AliceCarousel
        items={items}
        autoPlay
        autoPlayInterval={4000}
        infinite
        disableDotsControls
        disableButtonsControls
      />

      {/* White Overlay */}
      <div className="absolute inset-0 bg-white/30 z-10"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center h-full p-10 gap-10 z-20">
        
        {/* Cow Image */}
        <div className="flex-shrink-0">
          <Image 
            src="/Cowshome.png"
            alt="cow image"
            width={400}
            height={320}
            className="h-[20rem] w-full max-w-md rounded-2xl object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="relative max-w-3xl text-center p-10 md:p-20">
          {/* Text Overlay */}
          <div className="absolute inset-0   rounded-2xl -z-10"></div>

          <h2 className="text-4xl font-extrabold text-green-900 mb-6">
            Smarter Farming with AI 🐄
          </h2>
          <p className="text-lg text-gray-900 font-medium leading-relaxed">
            Our <span className="font-bold text-green-900">Cattle Detection system</span> 
            is designed to help farmers, researchers, and agri-tech innovators. 
            With just one click, you can upload an image and get instant cattle 
            recognition results. It’s 
            <span className="font-bold text-green-800"> fast, reliable, and easy to use</span> — 
            saving time and boosting productivity.
          </p>
        </div>

      </div>
    </div>
  )
}
