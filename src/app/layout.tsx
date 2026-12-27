import "./globals.css"
import { profile } from "../content/portfolio"
import { ThemeProvider } from "./Theme"
import { initializeTheme } from "./themePreference"

export const metadata = {
  title: `${profile.firstName} ${profile.lastName} — ${profile.headline}`,
  description: profile.intro,
}

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:initializeTheme}}/></head>
    <body><ThemeProvider>{children}</ThemeProvider></body>
  </html>
}
