export default function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4" id="loading-spinner">
      <div className="w-12 h-12 border-4 border-brutalist-black border-t-sunny rounded-full animate-spin"></div>
      <p className="text-sm font-bold text-brutalist-black uppercase tracking-wider">Loading...</p>
    </div>
  );
}
