import {
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
  } from "recharts"
  import { useState } from "react"
  
  const sampleData = [
    { name: "Mon", value: 40 },
    { name: "Tue", value: 65 },
    { name: "Wed", value: 35 },
    { name: "Thu", value: 80 },
    { name: "Fri", value: 55 },
    { name: "Sat", value: 70 },
    { name: "Sun", value: 50 },
  ]
  
  export default function ChartWidget() {
    const [type, setType] = useState<"bar" | "line">("bar")
  
    return (
      <div className="flex flex-col h-full">
        
        {/* Chart Type Switch */}
        <div className="flex justify-end mb-3">
          <button
            onClick={() => setType(type === "bar" ? "line" : "bar")}
            className="text-xs bg-slate-100 px-3 py-1 rounded-lg hover:bg-slate-200"
          >
            Switch to {type === "bar" ? "Line" : "Bar"}
          </button>
        </div>
  
        {/* Chart */}
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            {type === "bar" ? (
              <BarChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  strokeWidth={3}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
  
      </div>
    )
  }
  