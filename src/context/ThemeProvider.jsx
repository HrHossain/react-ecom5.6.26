import React, { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'

const Themes = ["light","dark"]
const ThemeProvider = ({children}) => {
    const [theme , setTheme] = useState(null)
    
    // 1. Detect system theme (device priority)
    const getSystemTheme = () =>{
         return window.matchMedia("(prefers-color-scheme: dark)").matches
         ? "dark":"light"
    }
    // 2. Initialize theme (device → user override)
    useEffect(()=>{
        const storedTheme = localStorage.getItem("theme")
        if(storedTheme && Themes.includes(storedTheme)){
             // ✅ USER PRIORITY (highest)
            setTheme(storedTheme)
        }else{
            // ✅ DEVICE PRIORITY (default)
            setTheme(getSystemTheme())
        }
    },[])

    // 3. apply theme globally
    useEffect(()=>{
        if(!theme) return;
        const root = document.documentElement
        Themes.forEach((t)=>root.classList.remove(`theme-${t}`))
        root.classList.add(`theme-${theme}`)
        localStorage.setItem("theme",theme)
    },[theme])

        if (!theme) return null;
  return (
    <ThemeContext.Provider value={{theme,setTheme}}>
        {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider