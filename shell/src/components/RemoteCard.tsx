import { type ComponentType, lazy, type LazyExoticComponent } from "react";

export const RemoteCard = (): LazyExoticComponent<ComponentType> =>
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  lazy(async () => import("@brownbag/react/Card"));
