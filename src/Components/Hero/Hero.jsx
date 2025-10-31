import React from 'react'
import HeroImg from "../../assets/1.png"

const Hero = () => {
    return (
        <>
            <div>
                
                <div className="container p-8 flex flex-col md:flex-row gap-6 mt-8 max-w-6xl mx-auto">
                    
                    {/* // Text Container */}
                    <div className='w-full md:w-1/2 mt-4 order-first md:order-first'> 
                        {/* 👆 CHANGE: order-first on mobile, and md:order-first on desktop (Text on Left) */}
                        <h1 className='text-3xl md:text-4xl lg:text-5xl font-semibold pt-24 pb-10'>
                            Delicious Food Is Waiting For You
                        </h1>
                        
                        <p className='mt-4'>
                            Lorem ipsum dolor sit amet consectetur adipisicing 
                            elit. Veniam eos beatae quae corporis, impedit providen 
                            sapiente sit inventore deserunt enim?
                        </p>
                        
                        <div className='flex gap-4 mt-8 justify-center md:justify-start'>
                            <button className='px-4 py-3 bg-orange-500 rounded-2xl font-bold text-white'>Food Menu</button>
                            <button className='px-4 py-3 bg-gray-500 rounded-2xl font-bold text-white'>Book Table</button>
                        </div>
                    </div>
                    
                    
                    {/* // Image Container */}
                    <div className='w-full md:w-1/2 mt-4 order-last md:order-last flex justify-center '>
                        {/* 👆 CHANGE: order-last on mobile, and md:order-last on desktop (Image on Right) */}
                        <img 
                            src={HeroImg} 
                            alt="Hero Image"
                            className='img-shadow animate-constant-spin max-w-[500px] w-[400px] mx-auto md:mx-0' 
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero