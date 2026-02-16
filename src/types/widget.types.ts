export type WidgetType = "todo" | "weather" | "chart" | "notes"

export interface Widget {
  id: string
  type: WidgetType
  title: string
  data: any
}

export interface DashboardState {
  layout: any[]
    theme: "light" | "dark"
  widgets: Record<string, Widget>
}
