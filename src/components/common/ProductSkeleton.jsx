const ProductSkeleton = () => (
  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
    <div className="skeleton aspect-square rounded-none" />
    <div className="space-y-2 p-4">
      <div className="skeleton h-3 w-1/3" />
      <div className="skeleton h-4 w-4/5" />
      <div className="skeleton h-4 w-1/2" />
    </div>
  </div>
);

export default ProductSkeleton;
