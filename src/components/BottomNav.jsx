import { navItems } from "../data";

function BottomNav({ page, onNavigate }) {
  return (
    <nav className="absolute inset-x-0 bottom-0 flex h-[100px] items-center justify-around bg-white px-2">
      {navItems.map(({ id, label, icon }) => (
        <button
          key={id}
          onClick={() => onNavigate(id)}
          className={`flex flex-1 flex-col items-center gap-1 text-xs transition hover:-translate-y-1 ${
            page === id ? "text-[#2870c0]" : "text-[#5c7185]"
          }`}
        >
          <i className={`${icon} text-2xl`}></i>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
