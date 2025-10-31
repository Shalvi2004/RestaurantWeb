import React from 'react'
import Img2 from "../../assets/3.png"
import Img3 from "../../assets/4.png"
import Img4 from "../../assets/5.png"

export const TopList = () => {
    const FOODDATA=[
        {
            id: 1,
            img: Img2,
            rating: "⭐⭐⭐⭐⭐",
            name: "FOOD NAME",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur totam dolores ea quis, abis neque magnam.",
            price: "$99.99"
        },
        {
            id: 2,
            img: Img3,
            rating: "⭐⭐⭐⭐⭐",
            name: "FOOD NAME",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur totam dolores ea quis, abis neque magnam.",
            price: "$99.99"
        },
        {
            id: 3,  
            img: Img4,
            rating: "⭐⭐⭐⭐⭐",
            name: "FOOD NAME",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur totam dolores ea quis, abis neque magnam.",
            price: "$99.99"
        }
    ]
  return (

    <div className='container p-10'> 
        <div className='text-center mb-14 mt-10'>
         <h1 className='text-4xl font-semibold '>Top List</h1>
         <p className='text-xl mt-4'>Our Top Items</p>
       </div>
    
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 '>
         {FOODDATA.map((items,index)=>(
             <div
             key={index}
             // ADDED: max-w-sm (reduces max width) and mx-auto (centers it)
             // ADDED: min-h-[450px] (makes it taller)
             className='bg-white/70 backdrop-blur-3xl p-4 rounded-3xl hover:scale-110 transition duration-300 max-w-sm mx-auto min-h-[450px]'
             >
                 <img src={items.img} alt="foodimg" 
                 // Keeping image size modest to fit the narrower card
                 className='w-40 sm:w-45 sm:h-45 mx-auto object-cover rounded-full'/>
             <div className='space-y-2 mt-4 text-center'> {/* Center text for better look on narrow card */}
                 {/* Adjusted text size slightly to match smaller card */}
                 <p className='text-base font-semibold'>{items.price}</p>
                 <p className='text-base font-semibold'>{items.name}</p>
                 <p className='text-sm'>{items.description}</p>
                 <span className='block pt-2'>{items.rating}</span> {/* Added block and padding for spacing */}
             </div>
             
            </div>
         ))}
 
        
        </div>
    </div>
  )
}