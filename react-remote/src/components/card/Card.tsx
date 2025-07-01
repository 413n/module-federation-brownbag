import "@/index.css";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";

function CardWidget() {
  const [count, setCount] = useState<number>(0);
  const url = `http://localhost:${import.meta.env.VITE_PORT}/`;
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Card Widget</CardTitle>
          <CardDescription>
            Remote App - React - running on{" "}
            <a href={url} target="_blank" className="underline">
              {url}
            </a>
          </CardDescription>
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

export default CardWidget;
