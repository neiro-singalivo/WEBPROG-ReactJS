import { useState } from "react";
import { categories } from "../data";

const emptyForm = {
  title: "",
  description: "",
  category: "School",
  date: "",
  time: "",
};

function to12Hour(time) {
  if (!time) return "Anytime";
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

function NewTaskSheet({ open, onClose, onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const close = () => {
    setForm(emptyForm);
    setError("");
    onClose();
  };

  const handleAdd = () => {
    if (!form.title.trim()) {
      setError("Task name is required.");
      return;
    }
    onAdd({
      title: form.title.trim(),
      category: form.category,
      time: to12Hour(form.time),
    });
    close();
  };

  const field =
    "mb-2 w-full rounded-full border border-slate-300 px-3 py-1 text-xs";
  const label = "text-sm font-semibold";

  return (
    <div
      className={`absolute inset-x-0 bottom-0 z-20 rounded-t-[28px] bg-white p-5 text-[#1b2e3d] transition-transform duration-300 ${
        open ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <h5 className="text-lg font-semibold">New Task</h5>
        <button onClick={close} aria-label="Close">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>
      <p className={label}>Title</p>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Task Name"
        className={field}
      />
      {error && <p className="-mt-1 mb-1 text-xs text-red-600">{error}</p>}
      <p className={label}>Description (Optional)</p>
      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Details about the task"
        className={field}
      />
      <p className={label}>Category</p>
      <select
        name="category"
        value={form.category}
        onChange={handleChange}
        className={field}
      >
        {categories
          .filter((c) => c !== "All")
          .map((c) => (
            <option key={c}>{c}</option>
          ))}
      </select>
      <div className="flex gap-2">
        <div className="flex-1">
          <p className={label}>Date</p>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className={field}
          />
        </div>
        <div className="flex-1">
          <p className={label}>Time</p>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className={field}
          />
        </div>
      </div>
      <div className="mt-2 flex justify-between">
        <button
          onClick={close}
          className="h-10 w-20 rounded-full bg-[#2f6fb0] text-xs text-white"
        >
          Cancel
        </button>
        <button
          onClick={handleAdd}
          className="h-10 w-20 rounded-full bg-[#2f6fb0] text-xs text-white"
        >
          Add Task
        </button>
      </div>
    </div>
  );
}

export default NewTaskSheet;
