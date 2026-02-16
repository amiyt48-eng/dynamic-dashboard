import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { v4 as uuidv4 } from "uuid"
const savedTheme =
  (localStorage.getItem("theme") as "light" | "dark") || "light"


const initialState: DashboardState = {
  layout: [],
  widgets: {},
  theme: savedTheme,

}

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    addWidget: (state, action: PayloadAction<{ type: string }>) => {
      const id = uuidv4()

      state.widgets[id] = {
        id,
        type: action.payload.type as any,
        title: `${action.payload.type.toUpperCase()} Widget`,
        data: {},
      }

      state.layout.push({
        i: id,
        x: 0,
        y: Infinity,
        w: 4,
        h: 5,
      })
    },

    removeWidget: (state, action: PayloadAction<string>) => {
      delete state.widgets[action.payload]
      state.layout = state.layout.filter(
        (item) => item.i !== action.payload
      )
    },

    updateLayout: (state, action: PayloadAction<any[]>) => {
      state.layout = action.payload
    },
    toggleTheme: (state) => {
        state.theme = state.theme === "light" ? "dark" : "light"
        localStorage.setItem("theme", state.theme)
      },
  },
})

export const { addWidget, removeWidget, updateLayout,toggleTheme } =
  dashboardSlice.actions

export default dashboardSlice.reducer
