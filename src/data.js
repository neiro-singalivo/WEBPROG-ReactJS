import november from "./assets/November.png";
import december from "./assets/December.png";
import january from "./assets/January.png";
import february from "./assets/February.png";

export const themes = [
  { name: "Navy", color: "#003478", text: "#ffffff" },
  { name: "Red", color: "#e53946", text: "#ffffff" },
  { name: "Yellow", color: "#ffd95a", text: "#1b2e3d" },
  { name: "Green", color: "#2e6b1f", text: "#ffffff" },
  { name: "Orange", color: "#ff9f4a", text: "#1b2e3d" },
];

export const categories = ["All", "School", "Work", "Personal"];
export const badgeColors = {
  School: "bg-blue-600",
  Work: "bg-red-600",
  Personal: "bg-green-600",
};

export const navItems = [
  { id: "home", label: "Home", icon: "fa-solid fa-house" },
  { id: "calendar", label: "Calendar", icon: "fa-regular fa-calendar" },
  { id: "tasks", label: "Task list", icon: "fa-regular fa-square-check" },
  { id: "settings", label: "Settings", icon: "fa-solid fa-gear" },
];

export const months = [
  { id: 1, label: "November 2026", img: november },
  { id: 2, label: "December 2026", img: december },
  { id: 3, label: "January 2027", img: january },
  { id: 4, label: "February 2027", img: february },
];

export const initialTasks = [
  {
    id: 1,
    time: "9:00 AM",
    title: "Study WEBPROG",
    category: "School",
    done: false,
  },
  {
    id: 2,
    time: "11:00 AM",
    title: "Use Tailwind",
    category: "Work",
    done: false,
  },
  { id: 3, time: "2:00 PM", title: "Rest", category: "Personal", done: false },
  {
    id: 4,
    time: "4:00 PM",
    title: "Finish SQL activity",
    category: "School",
    done: true,
  },
  {
    id: 5,
    time: "7:30 PM",
    title: "Get Pirate Token",
    category: "Personal",
    done: true,
  },
  {
    id: 6,
    time: "8:30 PM",
    title: "Wash the dishes",
    category: "Work",
    done: true,
  },
  {
    id: 7,
    time: "9:00 PM",
    title: "Prepare school bag",
    category: "Work",
    done: true,
  },
];

export const reminderSettings = [
  { id: "acad", label: "Academic", days: 3 },
  { id: "work", label: "Work", days: 1 },
  { id: "pers", label: "Personal", days: 0 },
];

export const preferences = [
  {
    id: "conflict",
    title: "Conflict alerts",
    desc: "Warn when two commitments overlap",
    on: true,
  },
  {
    id: "digest",
    title: "Daily priority digest",
    desc: "One summary each morning",
    on: true,
  },
  {
    id: "lowEffort",
    title: "Low-effort mode",
    desc: "Fewer prompts, minimal upkeep",
    on: false,
  },
];
