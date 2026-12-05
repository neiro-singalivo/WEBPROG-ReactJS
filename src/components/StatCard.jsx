function StatCard({ value, label }) {
  return (
    <div className="flex h-[85px] flex-1 flex-col items-center justify-center rounded-[20px] bg-[#eef7ea] text-[#0b2a4a]">
      <span className="text-[28px] font-bold leading-none">{value}</span>
      <small className="text-[#5b6b80]">{label}</small>
    </div>
  );
}

export default StatCard;
