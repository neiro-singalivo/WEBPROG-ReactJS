import ScreenTitle from "./ScreenTitle";
import StatCard from "./StatCard";
import Card from "./Card";
import TaskRow from "./TaskRow";

function HomeScreen({ user, tasks, theme, onToggle }) {
  const pending = tasks.filter((t) => !t.done);
  const times = pending.map((t) => t.time);
  const conflicts = new Set(times.filter((t, i) => times.indexOf(t) !== i))
    .size;

  const stats = [
    { id: 1, value: pending.length, label: "Tasks" },
    { id: 2, value: tasks.length - pending.length, label: "Tasks done" },
    { id: 3, value: conflicts, label: "Conflicts" },
  ];

  return (
    <>
      <ScreenTitle>Hello, {user}</ScreenTitle>
      <div className="mt-3 flex gap-2 px-4">
        {stats.map((s) => (
          <StatCard key={s.id} value={s.value} label={s.label} />
        ))}
      </div>
      <section className="mt-3 px-4">
        <Card title="Daily Schedule" theme={theme}>
          <div className="grid grid-cols-12 bg-[#c2e1ff] px-3 py-2 text-[11.5px] font-bold text-[#0b2a4a]">
            <span className="col-span-3">Time</span>
            <span className="col-span-5">Activity</span>
            <span className="col-span-4">Category</span>
          </div>
          <ul>
            {pending.map((t) => (
              <TaskRow key={t.id} {...t} onToggle={() => onToggle(t.id)} />
            ))}
            {pending.length === 0 && (
              <li className="p-3 text-center text-slate-500">
                All done for today.
              </li>
            )}
          </ul>
        </Card>
      </section>
      <section className="mt-5 px-4 pb-6">
        <Card title="Coming Soon" theme={theme} centered>
          <p className="p-3 text-center text-xs text-slate-500">
            Nothing scheduled beyond today yet.
          </p>
        </Card>
      </section>
    </>
  );
}

export default HomeScreen;
