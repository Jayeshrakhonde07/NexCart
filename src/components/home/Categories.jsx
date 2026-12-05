import { Link } from "react-router-dom";
import { formatLabel } from "../../utils/format";
import Reveal from "../common/Reveal";

// Categories are derived from the live catalogue; nothing here is hardcoded.
const Categories = ({ products }) => {
  const counts = new Map();
  products.forEach((p) => {
    if (p.category) counts.set(p.category, (counts.get(p.category) || 0) + 1);
  });
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  if (top.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h2 className="mb-6 text-2xl font-bold text-ink sm:text-3xl">Shop by category</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {top.map(([category, count], i) => (
          <Reveal key={category} delay={i * 0.03}>
            <Link
              to={`/product?category=${encodeURIComponent(category)}`}
              className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-ink"
            >
              <span className="text-sm font-semibold text-ink">{formatLabel(category)}</span>
              <span className="mt-6 text-xs text-slate-500">{count} products</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Categories;
