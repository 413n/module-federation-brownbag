import Card from "./components/Card.tsx";
import Calendar from "./components/Calendar.tsx";
import Chart from "./components/Chart.tsx";
import FinancialTable from "./components/FinancialTable.tsx";

function App() {
  return (
    <div
      style={{
        padding: "20px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <h1 style={{ fontSize: 30, fontWeight: 600 }}>Shell</h1>
      <div style={{ display: "flex", gap: 10 }}>
        <Calendar />
        <div style={{ width: 600 }}>
          <Chart />
        </div>
        <FinancialTable />
      </div>
      <div
        style={{
          display: "flex",
          gap: 20,
        }}
      >
        <Card />
      </div>
    </div>
  );
}

export default App;
