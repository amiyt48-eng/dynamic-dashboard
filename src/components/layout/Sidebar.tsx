import { useDispatch } from "react-redux"
import { addWidget } from "../../features/dashboard/dashboardSlice"

export default function Sidebar() {
  const dispatch = useDispatch()

  const widgets = ["todo", "weather", "chart", "notes"]

  return (
<div
  className="w-64 border-r border-[var(--border)] p-6"
  style={{ backgroundColor: "var(--sidebar-bg)" }}
>
      <h2 className="text-lg font-semibold mb-6">Widgets</h2>

      <div className="space-y-3">
        {widgets.map((type) => (
          <button
            key={type}
            onClick={() => dispatch(addWidget({ type }))}
            className="w-full py-2 px-4 bg-slate-900 text-white rounded-xl hover:bg-slate-700 transition"
          >
            Add {type}
          </button>
        ))}
      </div>
    </div>
  )
}
