import { lazy, Suspense, useEffect } from "react";

const RemoteReact = lazy(
  // @ts-ignore
  async () => import("reactRemote/remote-react-app"),
);

function RemoteVueWrapper() {
  useEffect(() => {
    // @ts-ignore
    import("vueRemote/remote-vue-app"); // Load and register the custom element
  }, []);

  // @ts-ignore
  return <hello-world></hello-world>; // Render the web component
}
function App() {
  return (
    <div
      style={{
        padding: "20px 20px",
      }}
    >
      <Suspense fallback="loading...">
        <div style={{ width: 400 }}>
          <RemoteReact />
        </div>
      </Suspense>
      <Suspense fallback="loading...">
        <div style={{ width: 400 }}>
          <RemoteVueWrapper />
        </div>
      </Suspense>
    </div>
  );
}

export default App;
