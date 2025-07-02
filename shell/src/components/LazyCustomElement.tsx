/* eslint-disable @typescript-eslint/ban-ts-comment*/
import React from "react";

type CustomElementLoaderProps = {
  tagName: string;
  loaded: boolean;
  fallback?: React.ReactNode;
  props?: Record<string, any>;
};

const LazyCustomElement: React.FC<CustomElementLoaderProps> = ({
  tagName,
  loaded,
  fallback = <div>Loading custom element...</div>,
  props = {},
}) => {
  if (!loaded) return <>{fallback}</>;

  return React.createElement(tagName, props);
};

export default LazyCustomElement;
