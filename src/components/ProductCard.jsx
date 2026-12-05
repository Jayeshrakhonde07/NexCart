import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Check, Heart } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useShop } from "../context/ShopContext";
import useRequireAuth from "../hooks/useRequireAuth";
import { formatLabel, formatPrice } from "../utils/format";

const ProductCard = ({ product }) => {
  const { id, title, price, thumbnail, images, category, brand, rating, discountPercentage } =
    product;

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useShop();
  const requireAuth = useRequireAuth();
  const reduce = useReducedMotion();
  const [added, setAdded] = useState(false);

  const productTitle = title || "Untitled Product";
  const productImage =
    thumbnail ||
    (Array.isArray(images) ? images[0] : images) ||
    "https://placehold.co/600x600/f3f1ed/78736a?text=Product";
  const detailsPath = `/product/${id}`;
  const wished = isWishlisted(id);
  const discount = Math.round(Number(discountPercentage) || 0);

  const handleAdd = () => {
    requireAuth(() => {
      addToCart(product, 1);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1500);
    });
  };

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.2 }}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
    >
      <div className="relative bg-slate-100">
        <Link to={detailsPath} className="block aspect-square overflow-hidden">
          <img
            src={productImage}
            alt={productTitle}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {discount >= 5 && (
          <span className="absolute left-2 top-2 rounded-md bg-ember px-2 py-1 text-[11px] font-semibold text-white">
            -{discount}%
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-pressed={wished}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white transition hover:scale-105 ${
            wished ? "text-ember" : "text-slate-600"
          }`}
        >
          <Heart size={17} fill={wished ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="mb-1 truncate text-[11px] font-medium uppercase tracking-wider text-slate-500">
          {brand || formatLabel(category)}
        </p>

        <Link
          to={detailsPath}
          className="line-clamp-2 text-sm font-semibold leading-5 text-ink hover:underline sm:text-[15px]"
        >
          {productTitle}
        </Link>

        {rating != null && (
          <div className="mt-2 flex items-center gap-1 text-slate-700">
            <Star size={13} fill="currentColor" className="text-amber-500" />
            <span className="text-xs font-medium">{Number(rating).toFixed(1)}</span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="text-base font-bold text-ink">{formatPrice(price)}</p>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${productTitle} to cart`}
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-white transition ${
              added ? "bg-emerald-600" : "bg-ink hover:bg-ember"
            }`}
          >
            {added ? <Check size={16} /> : <ShoppingCart size={16} />}
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
