import { useState } from "react";
import ScreenTitle from "./ScreenTitle";
import Card from "./Card";
import { themes, reminderSettings, preferences } from "../data";

function SettingsScreen({ user, theme, onThemeChange, onSwitchUser }) {
  const [lead, setLead] = useState(
    Object.fromEntries(reminderSettings.map((r) => [r.id, r.days])),
  );
  const [prefs, setPrefs] = useState(
    Object.fromEntries(preferences.map((p) => [p.id, p.on])),
  );

  return (
    <>
      <ScreenTitle>Settings</ScreenTitle>
      <div className="mx-5 my-4 flex items-center gap-4 text-white">
        <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#14b8c8] text-2xl">
          <i className="fa-solid fa-user"></i>
        </div>
        <div>
          <p className="text-lg font-medium">{user}</p>
          <p className="text-[13px] opacity-75">This is your user profile.</p>
        </div>
      </div>
      <div className="space-y-3 px-4 pb-6">
        <Card title={`Change Theme: ${theme.name}`} theme={theme}>
          <div className="flex justify-center gap-2 p-3">
            {themes.map((t) => (
              <button
                key={t.name}
                onClick={() => onThemeChange(t)}
                aria-label={t.name}
                className={`h-8 w-8 rounded-full ${theme.name === t.name ? "border-[3px] border-[#0b2a4a]" : "border-2 border-slate-300"}`}
                style={{ backgroundColor: t.color }}
              />
            ))}
          </div>
        </Card>

        <p className="text-xs text-white/60">Reminder lead time</p>
        {reminderSettings.map((r) => (
          <Card key={r.id}>
            <label className="block px-3 py-2 text-xs">
              {r.label}{" "}
              <span className="text-slate-500">
                {lead[r.id]} {lead[r.id] === 1 ? "day" : "days"} ahead
              </span>
              <input
                type="range"
                min="0"
                max="7"
                value={lead[r.id]}
                onChange={(e) =>
                  setLead({ ...lead, [r.id]: Number(e.target.value) })
                }
                className="w-full"
              />
            </label>
          </Card>
        ))}

        <p className="text-xs text-white/60">Preferences</p>
        <Card>
          {preferences.map((p) => (
            <label
              key={p.id}
              className="flex items-center justify-between border-b border-slate-200 px-3 py-2 last:border-0"
            >
              <span>
                <span className="block text-xs font-semibold">{p.title}</span>
                <small className="text-slate-500">{p.desc}</small>
              </span>
              <input
                type="checkbox"
                checked={prefs[p.id]}
                onChange={() => setPrefs({ ...prefs, [p.id]: !prefs[p.id] })}
                className="h-4 w-4 accent-[#14b8c8]"
              />
            </label>
          ))}
        </Card>

        <p className="text-xs text-white/60">Account</p>
        <Card>
          <div className="flex items-center justify-between px-3 py-2">
            <span>
              <span className="block text-xs font-semibold">Not you?</span>
              <small className="text-slate-500">Change Accounts</small>
            </span>
            <button
              onClick={onSwitchUser}
              className="text-xs text-blue-600 underline"
            >
              Switch user
            </button>
          </div>
        </Card>
      </div>
    </>
  );
}

export default SettingsScreen;
