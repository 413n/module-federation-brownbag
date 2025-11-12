import { LazyWrapper } from "./LazyWrapper";

export const Card = () => <LazyWrapper
/* @ts-ignore */
module={import("@brownbag/react/Card")}
fallback={<div>Loading React Card...</div>}
/> 

export const Calendar = () => <LazyWrapper
/* @ts-ignore */
module={import("@brownbag/react/Calendar")}
fallback={<div>Loading React Calendar...</div>}
/> 

export const LinearChart = () => <LazyWrapper
/* @ts-ignore */
module={import("@brownbag/react/LinearChart")}
fallback={<div>Loading React Linear Chart...</div>}
/> 