import React from 'react'
import Img from "../../assets/2.png"

const Banner = () => {
    return (
        <>
            <div className='container p-14 mt-20 '>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    {/* //img section */}
                    <div className='flex justify-center items-center'>
                        <img src={Img} alt="bannerimg"/>
                    </div>
                    {/* //textSection */}
                    <div className='flex flex-col justify-center'>
                        <h1 className='text-4xl font-semibold'>Food Is Always Good</h1>
                        <p className='py-4 font-semibold' >Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus eius, debitis porro minus maxime aspernatur vitae repellat ab eum quis repellendus fuga aliquam mollitia ipsam excepturi distinctio maiores nobis et?</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner  