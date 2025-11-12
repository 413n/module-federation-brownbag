/* eslint-disable @typescript-eslint/ban-ts-comment*/
import { useEffect, useState } from "react";
import LazyCustomElement from "./LazyCustomElement.tsx";

const FinancialTable = () => {
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		let mounted = true;

		const loadElement = async () => {
			try {
				// @ts-expect-error
				await import("@brownbag/vue/FinancialTable");
				if (mounted) setLoaded(true);
			} catch (err) {
				console.error("Failed to load @brownbag/vue/FinancialTable", err);
			}
		};

		loadElement();

		return () => {
			mounted = false;
		};
	}, []);

	return (
		<LazyCustomElement
			tagName="vue-financial-table"
			loaded={loaded}
			fallback={<div>Loading financial table...</div>}
		/>
	);
};

export default FinancialTable;
