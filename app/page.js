'use client'
import About from "@/components/About";
import Header from "@/components/Header";
import Navbar from "../components/Navbar"
import Services from "@/components/Services";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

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
   <>
   <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
   <Header isDarkMode={isDarkMode}/>
   <About isDarkMode={isDarkMode}/>
   <Services isDarkMode={isDarkMode}/>
   <Work isDarkMode={isDarkMode}/>
   <Contact isDarkMode={isDarkMode}/>
   <Footer isDarkMode={isDarkMode}/>
   </>
  );
}
