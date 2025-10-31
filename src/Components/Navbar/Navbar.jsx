import React, { useState } from 'react';
import { IoMenu, IoClose } from 'react-icons/io5'; // Using react-icons for the hamburger/close icons

const Navbar = () => {
    // State to handle the mobile menu visibility
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className='p-8 py-6 shadow-md bg-white sticky top-0 z-50'>
            {/* max-w-6xl mx-auto to center the content */}
            <div className="container flex justify-between items-center max-w-6xl mx-auto">
                
                {/* // Logo */}
                <div className='text-xl font-bold z-50'>
                    <h1>FOOD<span className='text-red-500'>EAT</span></h1>
                </div>
                
                {/* // Full Menu (Desktop) */}
                <div className='hidden md:block'>
                    <ul className='flex gap-8'>
                        <li className='cursor-pointer uppercase transition duration-300 hover:text-red-500 hover:border-b-2 border-red-500'>Home</li>
                        <li className='cursor-pointer uppercase transition duration-300 hover:text-red-500 hover:border-b-2 border-red-500'>Menu</li>
                        <li className='cursor-pointer uppercase transition duration-300 hover:text-red-500 hover:border-b-2 border-red-500'>Contact</li>
                    </ul>
                </div>

                {/* // Mobile Menu Toggle (Hamburger Icon) */}
                <div className='md:hidden z-50'>
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-3xl text-gray-800">
                        {isMenuOpen ? <IoClose /> : <IoMenu />}
                    </button>
                </div>

            </div>

            {/* --- Mobile Menu Drawer --- */}
            {/* The menu slides in from the left when 'isMenuOpen' is true */}
            <div 
                className={`
                    md:hidden fixed top-0 left-0 w-64 h-full bg-white shadow-xl p-6 transition-transform duration-300 z-40
                    ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                <div className='pt-20'> {/* Space for the fixed logo/toggle to be visible */}
                    <ul className='flex flex-col gap-6 text-lg'>
                        <li className='cursor-pointer uppercase hover:text-red-500' onClick={() => setIsMenuOpen(false)}>Home</li>
                        <li className='cursor-pointer uppercase hover:text-red-500' onClick={() => setIsMenuOpen(false)}>Menu</li>
                        <li className='cursor-pointer uppercase hover:text-red-500' onClick={() => setIsMenuOpen(false)}>Contact</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Navbar;