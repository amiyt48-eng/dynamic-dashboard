import { useState } from "react"

export default function NotesWidget() {
  const [note, setNote] = useState("")

  return (
    <textarea
      value={note}
      onChange={(e) => setNote(e.target.value)}
      placeholder="Write your notes..."
      className="w-full h-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 resize-none"
    />
  )
}
