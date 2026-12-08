function PhoneFrame({ children }) {
  return (
    <div className="min-h-screen bg-[#1b3356] sm:flex sm:items-center sm:justify-center sm:py-6">
      <div className="relative h-dvh w-full overflow-hidden bg-[#395784] sm:h-[640px] sm:w-[320px] sm:rounded-[40px] sm:border-[14px] sm:border-[#1e1e1e] sm:shadow-2xl">
        {children}
      </div>
    </div>
  );
}

export default PhoneFrame;
