import "@/index.css";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { Calendar } from "@/components/ui/calendar";

function CalendarWidget() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const url = `http://localhost:${import.meta.env.VITE_PORT}/`;
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Calendar Widget</CardTitle>
          <CardDescription>
            Remote App - React - running on{" "}
            <a href={url} target="_blank" className="underline">
              {url}
            </a>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-lg border"
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default CalendarWidget;
