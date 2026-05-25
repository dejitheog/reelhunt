export default function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="skeleton aspect-[2/3] rounded-lg w-full" />
      <div className="mt-2.5 space-y-1.5 px-0.5">
        <div className="skeleton h-3 rounded w-4/5" />
        <div className="skeleton h-2.5 rounded w-2/5" />
      </div>
    </div>
  );
}
