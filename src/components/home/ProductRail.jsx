import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCard from "../ProductCard";
import ProductSkeleton from "../common/ProductSkeleton";
import Reveal from "../common/Reveal";

const ProductRail = ({ title, subtitle, products, loading, to = "/product", limit = 4 }) => {
  if (!loading && (!products || products.length === 0)) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        <Link
          to={to}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-ink hover:text-ember"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {loading
          ? Array.from({ length: limit }, (_, i) => <ProductSkeleton key={i} />)
          : products.slice(0, limit).map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05}>
                <ProductCard product={p} />
              </Reveal>
            ))}
      </div>
    </section>
  );
};

export default ProductRail;
