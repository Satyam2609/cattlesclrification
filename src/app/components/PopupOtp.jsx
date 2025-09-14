'use client'
import { useState } from "react"

export default function PopupOtp({ onClose }) {
  const [number, setNumber] = useState("")
  const [otp, setOtp] = useState("")

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white/90 p-10 flex flex-col gap-6 justify-center items-center h-[20rem] rounded-2xl w-full max-w-md">
        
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
          value={otp}
          onChange={e => setOtp(e.target.value)}
          placeholder="Enter OTP" 
        />

        {/* Verify + Close */}
        <div className="flex gap-4">
          <button className="bg-green-500 text-white h-10 w-20 rounded-md">Verify</button>
          <button 
            className="bg-red-500 text-white h-10 w-20 rounded-md"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
