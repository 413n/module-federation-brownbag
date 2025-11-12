import FinancialTable from "./components/FinancialTable.tsx";
import { Calendar, Card, LinearChart } from "./components/LazyComponents.tsx";

function App() {
	return (
		<div
			className="p-8 flex flex-col gap-6"
		>
			<h1 className="text-2xl font-semibold">Shell</h1>

			<div className="flex flex-row gap-4">
				<div className="flex-1">
					<Calendar />
				</div>
				<div className="flex-1">
					<LinearChart />
				</div>
			</div>
			<div className="flex flex-row gap-4">
				<div className="flex-1">
					<FinancialTable />
				</div>
				<div className="flex-1">
					<Card />
				</div>

			</div>
		</div>
	);
}

export default App;
