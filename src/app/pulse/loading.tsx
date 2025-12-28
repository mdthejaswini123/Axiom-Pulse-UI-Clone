export default function PulseLoading() {
  return (
    <div className="flex-1 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="h-8 w-32 bg-bg-card animate-pulse rounded" />
        <div className="flex gap-2">
          <div className="h-8 w-24 bg-bg-card animate-pulse rounded" />
          <div className="h-8 w-24 bg-bg-card animate-pulse rounded" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((col) => (
          <div key={col} className="space-y-4">
            <div className="h-12 bg-bg-card animate-pulse rounded" />
            {[1, 2, 3, 4, 5].map((row) => (
              <div key={row} className="h-32 bg-bg-card animate-pulse rounded" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export { PulseLoading };