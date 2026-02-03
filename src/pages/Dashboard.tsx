import { useAuth } from "../store/useAuth"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js"

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement)

export default function Dashboard() {
  const user = useAuth((s) => s.user)

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        label: "Tasks Done",
        data: [1, 3, 2, 5, 4]
      }
    ]
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Welcome {user}</h1>
      <div style={{ width: 400 }}>
        <Line data={data} />
      </div>
    </div>
  )
}
