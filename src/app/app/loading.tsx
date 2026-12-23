export default function WebAppLoading() {
  return (
    <div className="min-h-screen bg-[#fefdf9]">
      <div className="h-16 border-b border-[#171717]/10 bg-white px-6 flex items-center justify-between">
        <div className="h-8 w-32 rounded-full bg-[#171717]/10 animate-pulse" />
        <div className="hidden md:flex gap-2">
          <div className="h-8 w-28 rounded-full bg-[#171717]/10 animate-pulse" />
          <div className="h-8 w-24 rounded-full bg-[#171717]/10 animate-pulse" />
          <div className="h-8 w-24 rounded-full bg-[#171717]/10 animate-pulse" />
        </div>
        <div className="h-8 w-24 rounded-full bg-[#fe4c5a]/20 animate-pulse" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="h-56 rounded-3xl bg-white border border-[#171717]/10 p-6 space-y-4">
          <div className="h-8 w-64 rounded-xl bg-[#171717]/10 animate-pulse" />
          <div className="h-16 w-full rounded-2xl bg-[#171717]/5 animate-pulse" />
          <div className="flex gap-3 justify-end">
            <div className="h-10 w-32 rounded-xl bg-[#171717]/10 animate-pulse" />
            <div className="h-10 w-36 rounded-xl bg-[#fe4c5a]/20 animate-pulse" />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-2xl bg-white border border-[#171717]/10 animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
