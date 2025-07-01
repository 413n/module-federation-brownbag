import { lazy, Suspense, useEffect } from "react";

const RemoteReact = lazy(
  // @ts-ignore
  async () => import("reactRemote/remote-react-app"),
);

const Calendar = lazy(
  // @ts-ignore
  async () => import("reactRemote/calendar-react-app"),
);
const LinearChart = lazy(
  // @ts-ignore
  async () => import("reactRemote/linear-chart-react-app"),
);

function VueCard() {
  useEffect(() => {
    // @ts-ignore
    import("vueRemote/vue-card"); // Load and register the custom element
  }, []);

  // @ts-ignore
  return <vue-card></vue-card>; // Render the web component
}

function VueFinancialTable() {
  useEffect(() => {
    // @ts-ignore
    import("vueRemote/vue-financial-table"); // Load and register the custom element
  }, []);

  // @ts-ignore
  return <vue-financial-table></vue-financial-table>; // Render the web component
}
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
      <div
        style={{
          display: "flex",
          gap: 20,
        }}
      >
        <Suspense fallback="loading...">
          <div style={{ width: 400 }}>
            <RemoteReact />
          </div>
        </Suspense>

        <Suspense fallback="loading...">
          <div style={{ width: 300 }}>
            <Calendar />
          </div>
        </Suspense>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Suspense fallback="loading...">
          <div style={{ width: 600 }}>
            <LinearChart />
          </div>
        </Suspense>
        <Suspense fallback="loading...">
          <div style={{ width: "100%", flex: 1 }}>
            <VueFinancialTable />
          </div>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
