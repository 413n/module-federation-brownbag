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
const LinearChart = lazy(
  // @ts-ignore
  async () => import("reactRemote/linear-chart-react-app"),
);
