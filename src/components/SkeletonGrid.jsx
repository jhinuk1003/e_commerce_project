export default function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-brutalist-card border-brutal rounded-lg shadow-brutal p-4 flex flex-col gap-3">
          <div className="skeleton h-44 w-full rounded-md"></div>
          <div className="skeleton h-4 w-3/4 rounded-md"></div>
          <div className="skeleton h-3 w-1/3 rounded-md"></div>
          <div className="skeleton h-5 w-1/4 rounded-md mt-auto"></div>
          <div className="skeleton h-10 w-full rounded-md mt-1"></div>
        </div>
      ))}
    </div>
  );
}
