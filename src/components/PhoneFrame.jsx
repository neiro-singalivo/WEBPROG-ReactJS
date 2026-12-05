function PhoneFrame({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1b3356] py-6">
      <div className="relative h-[640px] w-[320px] overflow-hidden rounded-[40px] border-[14px] border-[#1e1e1e] bg-[#395784] shadow-2xl">
        {children}
      </div>
    </div>
  );
}

export default PhoneFrame;
