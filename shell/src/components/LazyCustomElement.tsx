import React from "react";

type CustomElementLoaderProps = {
	tagName: string;
	loaded: boolean;
	fallback?: React.ReactNode;
	props?: Record<string, any>;
};

const LazyCustomElement = ({
	tagName,
	loaded,
	fallback = <div>Loading custom element...</div>,
	props = {},
}: CustomElementLoaderProps) => {
	if (!loaded) return <>{fallback}</>;

	return React.createElement(tagName, props);
};

export default LazyCustomElement;
