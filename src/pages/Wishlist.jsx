import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

const Wishlist = () => {
  const { wishlist } = useShop();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-ink">Wishlist</h1>
      <p className="mt-1 text-sm text-slate-500">Saved on this device.</p>

      {wishlist.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <Heart className="text-slate-300" size={36} />
          <h2 className="mt-4 text-lg font-semibold text-ink">Nothing saved yet</h2>
          <p className="mt-1 text-sm text-slate-500">Tap the heart on any product to save it here.</p>
          <Link to="/product" className="site-button mt-6 rounded-lg px-5 py-3 text-sm">Browse products</Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {wishlist.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
