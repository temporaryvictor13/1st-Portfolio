'use client'
import About from "@/components/About";
import Header from "@/components/Header";
import Navbar from "../components/Navbar"
import Services from "@/components/Services";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";

export default function Home() {

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [themeLoaded, setThemeLoaded] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const shouldUseDark = savedTheme
      ? savedTheme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;

    const frame = requestAnimationFrame(() => {
      setIsDarkMode(shouldUseDark);
      setThemeLoaded(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(()=>{
    if (!themeLoaded) return;

    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }else{
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  },[isDarkMode, themeLoaded])

  return (
   <main className="relative isolate min-h-screen text-black dark:text-white">
     <div className="fixed inset-0 z-0">
       <Image
         src={isDarkMode ? assets.background_dark : assets.background_light}
         alt=""
         fill
         priority
         sizes="100vw"
         className="object-cover"
       />
     </div>
     <div className="relative z-10">
       <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
       <Header isDarkMode={isDarkMode}/>
       <About isDarkMode={isDarkMode}/>
       <Services isDarkMode={isDarkMode}/>
       <Work isDarkMode={isDarkMode}/>
       <Contact isDarkMode={isDarkMode}/>
       <Footer isDarkMode={isDarkMode}/>
     </div>
   </main>
  );
}
