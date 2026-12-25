export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Chargement…</span>
      <div className="bg-petrol bg-grid h-56" />
      <div className="relative -mt-20 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto animate-pulse">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {Array.from({ length: 4 }, (_, index) => <div key={index} className="h-32 rounded-xl bg-white shadow-sm" />)}
          </div>
          <div className="h-96 rounded-xl bg-white shadow-sm" />
        </div>
      </div>
    </div>
  );
}
