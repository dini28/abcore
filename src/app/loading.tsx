export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="space-y-px bg-line-solid">
      <div className="h-40 animate-pulse bg-canvas" />
      <div className="grid gap-px bg-line-solid sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-40 animate-pulse bg-canvas" />
        ))}
      </div>
    </div>
  );
}
