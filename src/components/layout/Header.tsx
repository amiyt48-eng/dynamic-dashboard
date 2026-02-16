import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../app/store"
import { toggleTheme } from "../../features/dashboard/dashboardSlice"

export default function Header() {
  const dispatch = useDispatch()

  const theme = useSelector(
    (state: RootState) => state.dashboard.theme
  )

  return (
    <header
    className="h-16 px-6 flex items-center justify-between border-b border-[var(--border)]"
    style={{ backgroundColor: "var(--card-bg)", color: "var(--text)" }}
  >
  
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold tracking-wide">
          Dynamic Workspace Dashboard
        </h1>
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center gap-4">
        
        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="px-4 py-2 text-sm rounded-xl border border-[var(--border)] hover:opacity-80 transition"
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

      </div>
    </header>
  )
}
