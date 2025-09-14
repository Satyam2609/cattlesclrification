"use client"
import { useRouter } from "next/navigation"
import { use } from "react"

export default function signup(){
    const router = useRouter()

    const handlerender = () => {
        router.push("/")
    }
    return(
        <>
        
        
        <div className="min-h-screen w-full bg-green-300">
            <video className="h-screen w-screen" src="/videoplayback.mp4" loop  muted autoPlay/>
            
             <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white/30 backdrop-blur-[4px] p-10 flex flex-col gap-6 justify-center items-center h-[20rem] rounded-2xl w-full max-w-md">
      <button onClick={handlerender} className="w-full text-start cursor-pointer">Back</button>
        
        {/* Phone number input */}
        <div className="flex w-full gap-3">
            
          <input 
            className="border px-3 h-10 w-full rounded-md" 
            type="text" 
            placeholder="Enter number" 
          />
          <button className="bg-blue-500 text-white px-4 rounded-md">OTP</button>
        </div>

        {/* OTP input */}
        <input 
        
          className="border px-3 h-10 w-full rounded-md" 
          type="password"
          placeholder="Enter OTP" 
        />

        {/* Verify + Close */}
        <div className="flex gap-4">
          <button className="bg-green-500 text-white h-10 w-20 rounded-md">Verify</button>
         
        </div>
        
      </div>
    </div>
        </div>
        </>
    )
}