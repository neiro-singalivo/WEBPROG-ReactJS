function Card({ title, theme, children, centered = false }) {
  return (
    <div className="overflow-hidden rounded-[20px] bg-white text-[13px] text-slate-800">
      {title && (
        <div
          className={`px-4 py-2 text-base font-bold ${centered ? "text-center" : ""}`}
          style={{ backgroundColor: theme.color, color: theme.text }}
        >
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;
