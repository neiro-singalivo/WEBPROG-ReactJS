import { badgeColors } from "../data";

function TaskRow({ time, title, category, done, onToggle }) {
  return (
    <li className="grid grid-cols-12 items-center gap-1 border-t border-slate-200 px-3 py-2 text-xs">
      <span className="col-span-3 whitespace-nowrap">{time}</span>
      <button
        onClick={onToggle}
        className={`col-span-5 text-left ${done ? "text-slate-400 line-through" : ""}`}
        aria-pressed={done}
      >
        {title}
      </button>
      <span className="col-span-4">
        <span
          className={`rounded px-2 py-0.5 text-[10px] font-semibold text-white ${badgeColors[category]}`}
        >
          {category}
        </span>
      </span>
    </li>
  );
}

export default TaskRow;
