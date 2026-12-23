export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#fefdf9] flex flex-col items-center justify-center gap-4 px-4">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#fe4c5a] to-[#ff914c] animate-pulse flex items-center justify-center text-2xl shadow-lg">
        🍳
      </div>
      <div className="text-sm font-semibold text-[#171717]/60 animate-pulse">
        Warming up the kitchen…
      </div>
    </div>
  );
}
