'use client'
import {motion} from 'framer-motion'
import { useState } from 'react'
export default function UploadImg(){
  const [image , setImage] = useState({})
    return(
        <div className="h-full w-full flex justify-center items-center">
  <div className="flex  h-[22rem] w-full   bg-white/70 backdrop-blur-md  rounded-lg justify-center items-center gap-[10rem] border border-gray-200">

  <div className="w-full max-w-md text-xl ">
<label >Upload a clear image of your cattle to classify its breed and get instant insights! Make sure the animal is fully visible and the background is uncluttered for the best accuracy. Supported formats: JPG, PNG.</label>
  </div>
  <div>
{['>', '>', '>'].map((arrow, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0.2 }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.9 }}
              className="mx-0.5 text-4xl"
            >
              {arrow}
            </motion.span>
          ))}
  </div>

  <div>
    
    {/* Heading */}
    <div className="text-center">
      <h2 className="text-3xl font-extrabold text-gray-800">Upload Your Images</h2>
      <p className="text-sm text-gray-500 mt-2">Choose an image to get started 🚀</p>
    </div>

    {/* Upload box */}
    <label className="flex flex-col items-center justify-center w-72 h-36 border-2 border-dashed border-gray-400 rounded-xl cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all duration-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 text-gray-500 mb-2"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0l-3 3m3-3l3 3M17 8v12m0 0l-3-3m3 3l3-3" />
      </svg>
      <span className="text-gray-600 font-medium">Click to Upload</span>
      <input type="file" className="hidden" />
    </label>

    {/* Extra text */}
    <p className="text-xs text-gray-400">PNG, JPG or JPEG (Max 5MB)</p>
    </div>
  </div>
</div>

    )
}