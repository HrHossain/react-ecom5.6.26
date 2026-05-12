import { use } from "react"
import { ThemeContext } from "../context/ThemeContext"


function useTheme() {
  const ctx = use(ThemeContext)
  if(!ctx) throw new Error("useTheme must be used inside ThemeProvider")
    return ctx
}

export default useTheme