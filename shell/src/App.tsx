import FinancialTable from "./components/FinancialTable.tsx";
import { Calendar, Card, LinearChart } from "./components/LazyComponents.tsx";
// import Calendar from "@brownbag/react/Calendar";

function App() {
	return (
		<div
			className="p-8 flex flex-col gap-6"
		>
			<h1 className="text-3xl font-semibold">Shell</h1>

			<div className="flex flex-row gap-4">
				<div className="flex-1">
					<Calendar />
				</div>
				<div className="flex-1">
					<LinearChart />
				</div>
			</div>
			<div className="self-center">
				<FinancialTable />
			</div>
			<div className="flex flex-row gap-4">
				<Card />
			</div>
		</div>
	);
}

export default App;
