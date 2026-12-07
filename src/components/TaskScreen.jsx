import { useState } from "react";
import ScreenTitle from "./ScreenTitle";
import Card from "./Card";
import TaskRow from "./TaskRow";
import { categories } from "../data";

function TaskScreen({ tasks, theme, onToggle }) {
  const [filter, setFilter] = useState("All");
  const visible = tasks.filter(
    (t) => filter === "All" || t.category === filter,
  );

  return (
    <>
      <ScreenTitle>Task List</ScreenTitle>
      <div className="mt-3 flex gap-2 px-4">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-3 py-2 text-xs text-white ${filter === c ? "bg-[#2f6fb0]" : "bg-white/20"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <section className="mt-3 px-4 pb-6">
        <Card theme={theme}>
          <ul>
            {visible.map((t) => (
              <TaskRow key={t.id} {...t} onToggle={() => onToggle(t.id)} />
            ))}
            {visible.length === 0 && (
              <li className="p-3 text-center text-slate-500">
                No tasks in this category.
              </li>
            )}
          </ul>
        </Card>
      </section>
    </>
  );
}

export default TaskScreen;
