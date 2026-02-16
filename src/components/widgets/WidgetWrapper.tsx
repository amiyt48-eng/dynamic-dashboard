import { useDispatch } from "react-redux"
import { removeWidget } from "../../features/dashboard/dashboardSlice"
import TodoWidget from "./TodoWidget"
import NotesWidget from "./NotesWidget"
import ChartWidget from "./ChartWidget"

export default function WidgetWrapper({ widget }:any) {
  const dispatch = useDispatch()

  if (!widget) return null

  return (
<div
  className="rounded-2xl shadow-sm border border-[var(--border)] h-full flex flex-col"
  style={{ backgroundColor: "var(--card-bg)", color: "var(--text)" }}
>
      
      <div className="flex justify-between items-center px-4 py-3 border-b border-slate-100">
        <h3 className="font-medium text-slate-700">
          {widget.title}
        </h3>

        <button
          onClick={() => dispatch(removeWidget(widget.id))}
          className="text-red-500 hover:text-red-700"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 p-4 overflow-hidden">
  {widget.type === "todo" && <TodoWidget />}
  {widget.type === "notes" && <NotesWidget />}
  {widget.type === "chart" && <ChartWidget />}
</div>

    </div>
  )
}
