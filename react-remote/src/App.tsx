import CalendarWidget from "@/components/calendar/Calendar.tsx";
import CardWidget from "@/components/card/Card.tsx";
import LinearChartWidget from "@/components/linear-chart/LinearChart.tsx";

function App() {
	return (
		<div className="flex flex-col gap-2 p-3">
			<h1 className="font-semibold text-2xl">React - Remote</h1>
			<CardWidget />
			<CalendarWidget />
			<LinearChartWidget />
		</div>
	);
}

export default App;
