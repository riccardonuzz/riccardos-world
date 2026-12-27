"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { themeStorageKey } from "./themePreference"

type Theme = "day" | "night"
type Preference = Theme | "system"

const ThemeContext = createContext<{
  theme: Theme | null
  preference: Preference
  choose: (value: Preference) => void
}>({theme:null, preference:"system", choose:()=>{}})

export function ThemeProvider({children}:{children:ReactNode}) {
  const [preference,setPreference] = useState<Preference>("system")
  const [system,setSystem] = useState<Theme | null>(null)

  useEffect(()=>{
    const saved = document.documentElement.dataset.theme
    if (saved === "day" || saved === "night") setPreference(saved)

    const media = matchMedia("(prefers-color-scheme: dark)")
    const read = () => setSystem(media.matches ? "night" : "day")
    read()
    media.addEventListener("change",read)
    return ()=>media.removeEventListener("change",read)
  },[])

  function choose(value:Preference) {
    const root = document.documentElement
    if (value === "system") delete root.dataset.theme
    else root.dataset.theme = value
    setPreference(value)
    try {
      if (value === "system") localStorage.removeItem(themeStorageKey)
      else localStorage.setItem(themeStorageKey,value)
    } catch {
      // The preference still applies for this visit when storage is unavailable.
    }
  }

  const theme = preference === "system" ? system : preference
  return <ThemeContext.Provider value={{theme,preference,choose}}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}

const themeOptions = [
  {value:"system", label:"Use system theme", icon:<path d="M4 5h16v11H4zM8 20h8m-4-4v4"/>},
  {value:"day", label:"Day theme", icon:<>
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
  </>},
  {value:"night", label:"Night theme", icon:<path d="M20.7 14.2A9 9 0 0 1 9.8 3.3a9 9 0 1 0 10.9 10.9Z"/>},
] satisfies {value:Preference,label:string,icon:ReactNode}[]

export function ThemeSelector() {
  const {theme,preference,choose} = useTheme()
  return <div className="theme-selector" role="radiogroup" aria-label="Theme">
    {themeOptions.map(({value,label,icon})=><label key={value} title={label}>
      <input className="sr-only" type="radio" name="theme" value={value}
        aria-label={label} checked={preference === value} disabled={theme === null}
        onChange={()=>choose(value)}/>
      <span className="theme-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
          strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
      </span>
    </label>)}
  </div>
}
