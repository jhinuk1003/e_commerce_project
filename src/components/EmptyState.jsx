export default function EmptyState({ message = 'No products found' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center" id="empty-state">
      <div className="w-20 h-20 bg-lavender border-brutal rounded-md flex items-center justify-center shadow-brutal text-3xl">
        📦
      </div>
      <p className="text-lg font-black text-brutalist-black uppercase">{message}</p>
      <p className="text-sm font-medium text-brutalist-muted">Try adjusting your search or filters</p>
    </div>
  );
}
