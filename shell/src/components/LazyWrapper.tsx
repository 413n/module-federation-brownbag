import React, {
	type ComponentType,
	lazy,
	Suspense,
  useEffect,
  useState,
} from "react";

export const LazyWrapper = ({
	module,
	fallback = <div>Loading remote component...</div>,
}: {
	module: Promise<{ default: ComponentType<any> }>;
	fallback?: React.ReactNode;
}) => {
	const [Component, setComponent] = useState<React.LazyExoticComponent<React.ComponentType<any>> | "loading" | "error">(
		"loading",
	);

	useEffect(() => {
		if (!module ) return;

		const loadComponent = async () => {
			const ctx = `[lazy-import ${module}]`;
			console.info(`${ctx} Loading`);
			try {
				const result = lazy(async () => await module);

				if (!result) {
					console.error(
						`${ctx} got undefined, probably missing export default`,
					);
					setComponent("error");
				} else {
					setComponent(() => result);
				}

        return result
			} catch (error) {
				console.error(`${ctx} Error loading remote`, error);
				setComponent("error");
			}
		}

    void loadComponent();
	}, [ module]);

  const renderContent = () => {
		switch (Component) {
			case "error":
				return <span>⚠️ error</span>;
			case "loading":
				return <span>Loading...</span>;
			case undefined:
				console.error(`${module} is undefined`);
				return null;
			default:
				return <Component />;
		}
	};

	return (
		<Suspense fallback={fallback}>
		{renderContent()}	
		</Suspense>
	);
};

