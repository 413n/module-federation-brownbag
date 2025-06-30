import "./index.css";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";

function App() {
  const [count, setCount] = useState<number>(0);
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Remote App - React</CardTitle>
          <CardDescription>Remote running on :5174</CardDescription>
        </CardHeader>
        <CardContent>I'm a remote app 🚀</CardContent>
        <CardFooter className="flex gap-2">
          <Button onClick={() => setCount((prev) => prev + 1)}>Click</Button>
          <p>You have clicked: {count} times</p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default App;
