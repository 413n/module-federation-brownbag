/* eslint-disable @typescript-eslint/ban-ts-comment*/
import { lazy, type ReactElement } from "react";
import LazyComponent from "./LazyComponent.tsx";

const Chart = (): ReactElement => {
  // @ts-ignore
  const Component = lazy(async () => import("@brownbag/react/LinearChart"));
  return <LazyComponent component={Component} />;
};
export default Chart;
