/* eslint-disable @typescript-eslint/no-explicit-any*/
import React, {
  type ComponentType,
  type LazyExoticComponent,
  Suspense,
} from "react";

type LazyComponentProps = {
  component: LazyExoticComponent<ComponentType<any>>;
  fallback?: React.ReactNode;
};

const LazyComponent: React.FC<LazyComponentProps> = ({
  component: RemoteComponent,
  fallback = <div>Loading remote component...</div>,
}) => {
  return (
    <Suspense fallback={fallback}>
      <RemoteComponent />
    </Suspense>
  );
};

export default LazyComponent;
