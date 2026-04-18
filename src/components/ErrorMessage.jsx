export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center" id="error-message">
      <div className="w-20 h-20 bg-hot-pink border-brutal rounded-md flex items-center justify-center shadow-brutal text-3xl">
        💥
      </div>
      <p className="text-lg font-black text-brutalist-black uppercase">Oops! Something broke</p>
      <p className="text-sm font-medium text-brutalist-muted max-w-md">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 px-6 py-2.5 bg-sunny border-brutal-2 rounded-md text-sm font-black text-brutalist-black shadow-brutal-sm shadow-brutal-hover shadow-brutal-active transition-all duration-150 uppercase cursor-pointer"
          id="retry-btn"
        >
          Try Again ↻
        </button>
      )}
    </div>
  );
}
