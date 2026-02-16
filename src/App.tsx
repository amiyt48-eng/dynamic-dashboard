import Header from "./components/layout/Header"
import Sidebar from "./components/layout/Sidebar"
import DashboardCanvas from "./components/layout/DashboardCanvas"
import { useSelector } from "react-redux"
import type { RootState } from "@reduxjs/toolkit/query"
import { useEffect } from "react"

function App() {
  const theme = useSelector(
    (state: RootState) => state.dashboard.theme
  )

  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [theme])
  
    return (
      <div
        className="h-screen flex transition-colors duration-300"
        style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
      >
          <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <DashboardCanvas />
      </div>
    </div>
  )
}

export default App
