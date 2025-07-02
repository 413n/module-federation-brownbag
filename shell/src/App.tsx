import { lazy, Suspense } from "react";
import { LazyComponent } from "./components/LazyComponent.tsx";
import { loadRemote } from "@module-federation/runtime";

/*const RemoteReact = lazy(
  // @ts-ignore
  async () => import("reactRemote/Card"),
);*/

/*
type LazyComponentType = ({
  children,
}: {
  children?: React.ReactNode;
}) => React.JSX.Element;*/

/*function VueFinancialTable() {
  useEffect(() => {
    // @ts-ignore
    import("@brownbag/vue/FinancialTable"); // Load and register the custom element
  }, []);

  // @ts-ignore
  return <vue-financial-table></vue-financial-table>; // Render the web component
}*/
loadRemote("reactRemote/Card");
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
      {/*<RemoteReact />*/}

      {/*<div
        style={{
          display: "flex",
          gap: 20,
        }}
      >
        <LazyComponent<LazyComponentType>
          loading={null}
          scope={"@brownbag/react"}
          module="Card"
          render={(Component) => <Component />}
        />
        <LazyComponent<LazyComponentType>
          loading={null}
          scope={"@brownbag/react"}
          module="Calendar"
          render={(Component) => <Component />}
        />
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ width: 600 }}>
          <LazyComponent<LazyComponentType>
            loading={null}
            scope={"@brownbag/react"}
            module="LinearChart"
            render={(Component) => <Component />}
          />
        </div>
        <Suspense fallback="loading...">
          <div style={{ width: "100%", flex: 1 }}>
            <VueFinancialTable />
          </div>
          <LazyComponent<LazyComponentType>
            loading={null}
            scope={"@brownbag/vue"}
            module="FinancialTable"
            render={(Component) => <Component />}
          />
        </Suspense>
      </div>*/}
    </div>
  );
}

export default App;
