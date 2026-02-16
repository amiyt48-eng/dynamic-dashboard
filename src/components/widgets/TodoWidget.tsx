import { useState } from "react"

export default function TodoWidget() {
  const [todos, setTodos] = useState<string[]>([])
  const [input, setInput] = useState("")

  const addTodo = () => {
    if (!input.trim()) return
    setTodos([...todos, input])
    setInput("")
  }

  const removeTodo = (index: number) => {
    const updated = todos.filter((_, i) => i !== index)
    setTodos(updated)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-2 mb-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task..."
          className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
        />
        <button
          onClick={addTodo}
          className="bg-slate-900 text-white px-3 rounded-lg hover:bg-slate-700"
        >
          Add
        </button>
      </div>

      <div className="flex-1 overflow-auto space-y-2">
        {todos.map((todo, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-lg"
          >
            <span className="text-sm">{todo}</span>
            <button
              onClick={() => removeTodo(index)}
              className="text-red-500 text-xs"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
