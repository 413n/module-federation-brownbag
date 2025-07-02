/* eslint-disable @typescript-eslint/ban-ts-comment*/
import { lazy, type ReactElement } from "react";
import LazyComponent from "./LazyComponent.tsx";

const Card = (): ReactElement => {
  // @ts-ignore
  const Component = lazy(async () => import("@brownbag/react/Card"));
  return <LazyComponent component={Component} />;
};
export default Card;
