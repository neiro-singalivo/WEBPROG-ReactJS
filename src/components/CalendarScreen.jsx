import { useState } from "react";
import ScreenTitle from "./ScreenTitle";
import Card from "./Card";
import { months } from "../data";

function CalendarScreen({ tasks, theme }) {
  const [index, setIndex] = useState(0);
  const month = months[index];
  const [today] = useState(() =>
    new Date().toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
  );
  const count = tasks.filter((t) => !t.done).length;

  const go = (step) => setIndex((index + step + months.length) % months.length);

  return (
    <>
      <ScreenTitle>Calendar</ScreenTitle>
      <section className="mt-3 px-2">
        <div
          className="mb-2 flex items-center justify-between px-1 text-white"
          style={{ backgroundColor: theme.color, color: theme.text }}
        >
          <button
            onClick={() => go(-1)}
            className="px-3 py-1"
            aria-label="Previous month"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <h5 className="font-bold">{month.label}</h5>
          <button
            onClick={() => go(1)}
            className="px-3 py-1"
            aria-label="Next month"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
        <img
          src={month.img}
          alt={month.label}
          className="mx-auto h-[200px] w-[280px] object-cover"
        />
      </section>
      <section className="mt-5 px-4 pb-6">
        <Card title={today} theme={{ color: "#fff", text: "#1b2e3d" }}>
          <p className="p-2 text-center text-xs text-slate-500">
            {count} events today
          </p>
        </Card>
      </section>
    </>
  );
}

export default CalendarScreen;
