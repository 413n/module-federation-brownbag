import CardWidget from "@/components/card/Card.tsx";
import CalendarWidget from "@/components/calendar/Calendar.tsx";
import LinearChartWidget from "@/components/linear-chart/LinearChart.tsx";

function App() {
  return (
    <div className="p-3 flex flex-col gap-2">
      <h1 className="font-semibold text-2xl">React - Remote</h1>
      <CardWidget />
      <CalendarWidget />
      <LinearChartWidget />
    </div>
  );
}

export default App;
