'use client'
import { useEffect, useState } from "react"
import PopupOtp from "./components/PopupOtp"
import ExplainSection from "./components/explainSection"
import Navbar from "./components/Navbar"
import UploadImg from "./components/UploadImg"
import CattlesHealth from "./components/cattlesHealth"
import HowUWork from "./components/HowUWork"
import Footer from "./components/Footer"

export default function Home() {
  
  return (
    <>
     
    
      <div className=" h-auto bg-gradient-to-b from-green-200 via-green-300 to-green-400">
        <Navbar />
        <ExplainSection />
     
      
      <UploadImg/>
      <HowUWork/>
      <CattlesHealth/>
      <Footer/>
      </div>
      
    </>
  )
}
