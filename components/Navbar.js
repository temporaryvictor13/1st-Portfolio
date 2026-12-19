import Image from "next/image";
import React, { useRef } from 'react'
import { assets } from "../assets/assets";

const Navbar = ({isDarkMode, setIsDarkMode}) => {

    const sideMenuRef = useRef()

    const openMenu = ()=>{
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }
    const closeMenu = ()=>{
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }

  return (
    <>
        <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 text-[#241329] bg-[#e8e3d8]/75 backdrop-blur-md shadow-sm dark:text-[#FFF4D6] dark:bg-darkTheme/80`}>
            <a href="#top">
                <Image src={isDarkMode ? assets.logo_dark : assets.logo} alt="" className='w-28 cursor-pointer mr-14' />
            </a>        

            <ul className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3">
                <li><a href="#top">Home</a></li>
                <li><a href="#about">About me</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#work">My Work</a></li>
                <li><a href="#contact">Contact me</a></li>
            </ul>

            <div className='flex items-center gap-4'>

                <button onClick={()=> setIsDarkMode(prev => !prev)}>
                    <Image src={isDarkMode ? assets.sun_icon : assets.moon_icon} alt="" className='w-6' />
                </button>

                <a href="#contact" className='hidden lg:flex items-center gap-3
                px-6 py-2.5 border border-[#241329]/30 rounded-full ml-4 bg-[#fff8e7]/60 text-[#241329] transition hover:bg-[#fff8e7]/90 dark:border-[#FFF4D6]/50 dark:bg-transparent dark:text-[#FFF4D6] dark:hover:bg-[#4B1770] dark:hover:text-[#FFF4D6]'>Contact <Image src={isDarkMode ? assets.arrow_icon_dark :assets.arrow_icon} alt="" className='w-3'/></a>

                <button className='block md:hidden ml-3' onClick={openMenu}>
                    <Image src={isDarkMode ? assets.menu_white :assets.menu_black} alt="" className='w-6' />
                </button>
            </div>


        {/*-- ---- mobile menu ------ -- */}

        <ul ref={sideMenuRef} className="flex md:hidden flex-col gap-4 py-20 px-10 fixed 
        -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50  dark:text-white transition duration-500 dark:bg-darkHover dark:text-white">
             
                <div className='absolute right-6 top-6' onClick={closeMenu}>
                    <Image src={isDarkMode ? assets.close_white : assets.close_black} alt='' className="w-5 cursor-pointer" />
                </div>

                <li><a onClick={closeMenu} href="#top">Home</a></li>
                <li><a onClick={closeMenu} href="#about">About me</a></li>
                <li><a onClick={closeMenu} href="#services">Services</a></li>
                <li><a onClick={closeMenu} href="#work">My Work</a></li>
                <li><a onClick={closeMenu} href="#contact">Contact me</a></li>
        </ul>



        </nav> 
    </>
  )
}

export default Navbar
