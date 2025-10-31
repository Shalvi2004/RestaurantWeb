import React from 'react'
import Hero from './Components/Hero/Hero'
import Navbar from './Components/Navbar/Navbar'
import { TopList } from './Components/TopList/TopList'

import bgImg from "./assets/2.png"
import Banner from './Components/Banner/Banner'
import Services from './Components/OurServices/Services'


const bgstyle={
  backgroundImage:`url(${bgImg})`,
  backgroundRepeat:'no-repeat',
  backgroundSize:'cover',
  backgroundPosition:'center',
}

const App = () => {
  return (
    <div style={bgstyle} className='overflow-x-hidden'>
      {/* ✅ CORRECTED TYPO: 'backdrp-blur-8xl' -> 'backdrop-blur-2xl'
        
        The outer div provides the background image, and the inner div 
        uses the `backdrop-blur` utility to apply the blur effect to all 
        content *behind* the inner div (which is the background image).
      */}
      <div className='min-h-screen bg-white/50 backdrop-blur-2xl'> 
        <Navbar/>
        <Hero/>
        <TopList/>
        <Banner/>
        <Services/>
      </div>
    
    </div>
  )
}

export default App