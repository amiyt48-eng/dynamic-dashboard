import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../app/store"
import { updateLayout } from "../../features/dashboard/dashboardSlice"
import WidgetWrapper from "../widgets/WidgetWrapper"
import GridLayout from "react-grid-layout"



export default function DashboardCanvas() {
  const dispatch = useDispatch()

  const { layout, widgets } = useSelector(
    (state: RootState) => state.dashboard
  )

  return (
    <div className="p-6 flex-1 overflow-auto">
<GridLayout
  className="layout"
  layout={layout}
  cols={12}
  rowHeight={30}
  width={1200}
  onLayoutChange={(newLayout) =>
    dispatch(updateLayout(newLayout))
  }
>
  {layout.map((item) => (
    <div key={item.i}>
      <WidgetWrapper widget={widgets[item.i]} />
    </div>
  ))}
</GridLayout>

    </div>
  )
}
