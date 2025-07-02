import { lazy } from "react";
import { LazyComponent } from "./components/LazyComponent.tsx";

type LazyComponentType = ({
  children,
}: {
  children?: React.ReactNode;
}) => React.JSX.Element;

const RemoteReact = lazy(
  // @ts-ignore
  async () => import("@brownbag/react/Card"),
);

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
        {/*<Suspense fallback="loading...">
          <RemoteReact />
        </Suspense>*/}
        <LazyComponent<LazyComponentType>
          loading={null}
          scope={"@brownbag/react"}
          module="Calendar"
          render={(Component) => <Component />}
        />
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ width: 600 }}></div>
      </div>
    </div>
  );
}

export default App;
