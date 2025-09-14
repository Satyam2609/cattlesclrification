"use client"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Poppins } from "next/font/google" 

// Google Font
const poppins = Poppins({ weight: ['400','600','700'], subsets: ['latin'] })

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className={`${poppins.className} w-full  backdrop-blur-md bg-white/30 shadow-2xl`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 font-extrabold text-3xl tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 drop-shadow-lg">
            🏆 CattleCare
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-10 font-semibold text-gray-800">
            {["Home","Sign Up","About","Contact"].map((item, idx) => (
              <a 
                key={idx}
                href={`/${item.toLowerCase().replace(" ","")}`} 
                className="relative group px-3 py-1 rounded-md   transition-all duration-300"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-1 bg-green-500 transition-all group-hover:w-full rounded"></span>
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none p-2 rounded-full hover:bg-purple-200/50 transition"
            >
              {isOpen ? <X size={28}/> : <Menu size={28}/> }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white/50 backdrop-blur-md overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 py-4' : 'max-h-0 py-0'}`}>
        {["Home","Sign Up","About","Contact"].map((item, idx) => (
          <a 
            key={idx}
            href={`/${item.toLowerCase().replace(" ","")}`} 
            className="block px-6 py-3 text-gray-800 font-semibold hover:text-pink-500 transition"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}
