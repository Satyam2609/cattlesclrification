"use client"
import { motion , AnimatePresence, scale, delay } from "framer-motion"
import Image from "next/image"
import { useEffect, useState } from "react"

export default function HowUWork(){
    const [Slicedata , setSlicedata] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setSlicedata((prev) => (prev === 2 ? 0 : prev + 1))
        } , 8000)
        return () =>clearInterval(interval)
       
    },[])
     const variants = {
    hidden: { y: "-100%", opacity: 0 , scale:0.2 , duration:0.8 , delay:1.5},
    visible: { y: 0, opacity: 1, scale: 1.05,  transition: { duration: 0.8 , type:"spring" , stiffness:50 } },
    exit: { y: "100%", opacity: 0,scale:0.2, transition: { duration: 0.8, delay: 1.5 } } 

  }
    const data = [
        {
            images:"/HowCattles.png",
            title:"Step 1: Capture 5 clear photos of your cattle from different sides (front, back, left, right, and top) to ensure accurate analysis."
        },
        {
            images:"/cattleshealth.png",
            title:"Step 2: Upload these photos easily on our website using the simple upload option — quick, safe, and hassle-free."
        },
        {
            images:"/cattlesprecaution.png",
            title:"Step 3: Get detailed health insights, possible issues, and precautionary measures for your cattle instantly after analysis."
        }
    ]
    return(
        <div className="h-auto flex flex-col justify-center items-center bg-white/30 overflow-hidden ">
            <div className="w-full max-w-sm flex justify-center rounded-2xl mt-10 text-center text-3xl p-5 font-bold text-white bg-green-500">How You will Use</div>
            <AnimatePresence mode="wait">
            <motion.div
            key={Slicedata}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            
            transition={{type:'spring' , stiffness:20 , staggerChildren:0.20}}
             className="h-[30rem] overflow-hidden  flex justify-center  w-full">
                {
                    data.slice(Slicedata , Slicedata + 1).map((items , index) =>(
                        <div key={index} className="flex  justify-center items-center gap-30">
                            
                            <Image 
  src={items.images} 
  alt={items.title} 
  width={500} 
  height={200} 
  className="object-contain shadow-2xl bg-white p-2 rounded-2xl"
 />

                            <div className="w-full max-w-sm">
                                <label className="text-white text-3xl w-full max-w-[10rem]">{items.title}</label>
                            </div>
                        </div>
                    ))
                }
            </motion.div>
            </AnimatePresence>
        </div>
    )
}