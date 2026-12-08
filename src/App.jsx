import { useState } from "react";
import PhoneFrame from "./components/PhoneFrame";
import LoginScreen from "./components/LoginScreen";
import HomeScreen from "./components/HomeScreen";
import CalendarScreen from "./components/CalendarScreen";
import TaskScreen from "./components/TaskScreen";
import SettingsScreen from "./components/SettingsScreen";
import BottomNav from "./components/BottomNav";
import NewTaskSheet from "./components/NewTaskSheet";
import { initialTasks, themes } from "./data";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [tasks, setTasks] = useState(initialTasks);
  const [theme, setTheme] = useState(themes[0]);
  const [sheetOpen, setSheetOpen] = useState(false);

  const toggleDone = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const addTask = (task) =>
    setTasks([...tasks, { ...task, id: Date.now(), done: false }]);
  const logout = () => {
    setUser(null);
    setPage("home");
  };

  if (!user) {
    return (
      <PhoneFrame>
        <LoginScreen onLogin={setUser} />
      </PhoneFrame>
    );
  }

  const screens = {
    home: (
      <HomeScreen
        user={user}
        tasks={tasks}
        theme={theme}
        onToggle={toggleDone}
      />
    ),
    calendar: <CalendarScreen tasks={tasks} theme={theme} />,
    tasks: <TaskScreen tasks={tasks} theme={theme} onToggle={toggleDone} />,
    settings: (
      <SettingsScreen
        user={user}
        theme={theme}
        onThemeChange={setTheme}
        onSwitchUser={logout}
      />
    ),
  };

  return (
    <PhoneFrame>
      <main className="absolute inset-x-0 top-0 bottom-[100px] overflow-y-auto">
        {screens[page]}
      </main>
      <BottomNav page={page} onNavigate={setPage} />
      {page !== "settings" && (
        <button
          onClick={() => setSheetOpen(true)}
          aria-label="Add task"
          className="absolute right-5 bottom-[115px] flex h-10 w-10 items-center justify-center rounded-full bg-[#14b8c8] text-white shadow-lg"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
      )}
      <NewTaskSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onAdd={addTask}
      />
    </PhoneFrame>
  );
}

export default App;
