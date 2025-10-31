import React from 'react'
import { FaMobileAlt } from "react-icons/fa";
import { MdFastfood } from "react-icons/md";
import { MdFoodBank } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";

const Services = () => {
  return (
    <>
    <div className="container p-12 mt-20">
        <div className='text-center mb-12'>
            <h1 className='text-4xl font-semibold'>Our Services</h1>
            <p className='mt-2 text-xl'>Our Top Services</p>
        </div>
        {/* icons section */}
        <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-12 mt-20'>
            <div className='flex justify-center items-center gap-3'>
            <FaMobileAlt className='text-3xl'/>
            <p className='text-2xl font-semibold '>OnlineBooking</p>
            </div>
            <div className='flex justify-center items-center gap-3'>
                 <MdFastfood className='text-3xl'/>
                 <p className='text-2xl font-semibold' >Food Delivery</p>
            </div>
            <div className='flex justify-center items-center gap-3'>
                    <MdFoodBank className='text-3xl'/>
                    <p className='text-2xl font-semibold'>Healthy Food</p>
            </div>
            <div className='flex justify-center items-center gap-3'>
                    <CiDeliveryTruck className='text-3xl'/>
                    <p className='text-2xl font-semibold'>Delivery</p>
            </div>
        </div>
    </div>
    </>
  )
}

export default Services