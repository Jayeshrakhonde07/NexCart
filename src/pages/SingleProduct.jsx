import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Package,
  AlertCircle,
} from "lucide-react";

import Loading from "../assets/Loading4.webm";
import Breadcrums from "../components/Breadcrums";
import { useCart } from "../context/CartContext";
import { getData } from "../context/DataContext";
import { useShop } from "../context/ShopContext";
import useRequireAuth from "../hooks/useRequireAuth";
import { formatLabel } from "../utils/format";

const SingleProduct = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { data } = getData();
  const requireAuth = useRequireAuth();
  const { toggleWishlist, isWishlisted, trackView } = useShop();

  const cached = useMemo(
    () =>
      (Array.isArray(data) ? data : []).find((p) => String(p.id) === String(id)) ||
      null,
    [data, id],
  );

  const [product, setProduct] = useState(cached);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const getSingleProduct = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`https://dummyjson.com/products/${id}`, {
        timeout: 15000,
      });

      if (!response.data?.id) throw new Error("Product not found");
      setProduct(response.data);
    } catch (err) {
      console.error("Unable to fetch product:", err);
      setError(
        "We couldn't load this product. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    setQuantity(1);
    setImageLoaded(false);

    if (cached) {
      setProduct(cached);
      setError("");
      setLoading(false);
    } else {
      setProduct(null);
      getSingleProduct();
    }
  }, [id, cached, getSingleProduct]);

  useEffect(() => {
    if (product) trackView(product);
  }, [product, trackView]);

  const isFavorite = product ? isWishlisted(product.id) : false;
  const price = Number(product?.price || 0);
  const discount = Number(product?.discountPercentage || 0);
  const originalPrice = discount > 0 ? price / (1 - discount / 100) : price;
  const savings = Math.max(0, originalPrice - price);
  const rating = Number(product?.rating) || 0;
  const productImage = product?.images?.[0] || product?.thumbnail || "";

  const handleQuantityChange = (value) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      setQuantity(1);
      return;
    }
    setQuantity(Math.min(99, Math.max(1, Math.floor(parsed))));
  };

  const handleAddToCart = () => {
    if (!product) return;

    requireAuth(() => {
      addToCart(product, quantity);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1800);
    });
  };

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
        <div className="flex flex-col items-center">
          <video
            muted
            autoPlay
            loop
            playsInline
            className="h-40 w-40 object-contain sm:h-52 sm:w-52"
          >
            <source src={Loading} type="video/webm" />
          </video>
          <p className="mt-3 animate-pulse text-sm font-medium text-slate-500">
            Loading product details...
          </p>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertCircle size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
            Product Not Available
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {error || "We couldn't find this product."}
          </p>

          <button
            type="button"
            onClick={getSingleProduct}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:shadow-lg"
          >
            Try Again
          </button>

          <div>
            <Link
              to="/product"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-indigo-700"
            >
              <ArrowLeft size={16} />
              Back to Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <section className="relative overflow-hidden bg-blue-700">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-blue-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          >
            <ArrowLeft size={17} />
            Back to Products
          </Link>

          <div className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
              Discover NexCart
            </p>
            <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Product Details
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Explore the details, choose your quantity, and add your favorite
              products to your cart.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <Breadcrums productTitle={product.title} />

        <section className="mt-5 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Image */}
          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:min-h-[480px] sm:p-10">
            {discount > 0 && (
              <span className="absolute left-5 top-5 z-10 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white shadow-lg">
                {Math.round(discount)}% OFF
              </span>
            )}

            <button
              type="button"
              onClick={() => product && toggleWishlist(product)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
              className={`absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border transition ${
                isFavorite
                  ? "border-red-200 bg-red-50 text-red-500"
                  : "border-slate-200 bg-white text-slate-500 hover:border-red-200 hover:text-red-500"
              }`}
            >
              <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Package className="animate-pulse text-slate-300" size={44} />
              </div>
            )}

            <img
              src={productImage}
              alt={product.title || "Product image"}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
              className={`relative z-0 max-h-[420px] w-full object-contain transition duration-500 hover:scale-105 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {product.category && (
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                    {formatLabel(product.category)}
                  </span>
                )}
                {product.brand && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {product.brand}
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
                {product.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 text-amber-500">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      size={17}
                      fill={n <= Math.round(rating) ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-700">
                  {rating ? rating.toFixed(1) : "Product overview"}
                </span>
                {product.stock != null && (
                  <span className="text-xs text-slate-500">
                    · {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold text-blue-700 sm:text-4xl">
                  ${price.toFixed(2)}
                </span>
                {discount > 0 && (
                  <span className="text-lg text-slate-400 line-through">
                    ${originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {discount > 0 && (
                <p className="mt-2 text-sm font-semibold text-emerald-600">
                  You save ${savings.toFixed(2)} on this product.
                </p>
              )}
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">Product Description</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {product.description || "No description is available for this product."}
              </p>
            </div>

            <div>
              <label htmlFor="quantity" className="mb-3 block text-sm font-bold text-slate-800">
                Select Quantity
              </label>

              <div className="flex w-fit items-center gap-4 rounded-xl border border-slate-200 bg-white p-1.5">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((p) => Math.max(1, p - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={17} />
                </button>

                <input
                  id="quantity"
                  type="number"
                  min={1}
                  max={99}
                  value={quantity}
                  onChange={(e) => handleQuantityChange(e.target.value)}
                  className="w-12 appearance-none border-0 bg-transparent text-center text-base font-bold text-slate-900 outline-none"
                />

                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= 99}
                  onClick={() => setQuantity((p) => Math.min(99, p + 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus size={17} />
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-400">Maximum 99 items per selection.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl ${
                  added
                    ? "bg-emerald-600 shadow-emerald-600/20"
                    : "bg-blue-600 shadow-blue-600/20 hover:from-blue-700 hover:to-violet-700"
                }`}
              >
                {added ? <Check size={20} /> : <ShoppingCart size={20} />}
                {added ? "Added to Cart" : "Add to Cart"}
              </button>

              <Link
                to="/cart"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-4 font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                View Cart
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <Truck size={21} className="shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Delivery</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {product.shippingInformation || "Delivery options at checkout"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <ShieldCheck size={21} className="shrink-0 text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Warranty</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {product.warrantyInformation || "Secure checkout setup"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <RotateCcw size={21} className="shrink-0 text-violet-600" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Returns</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {product.returnPolicy || "Check store return policy"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="font-bold text-slate-900">Looking for something else?</h3>
            <p className="mt-1 text-sm text-slate-500">
              Explore more products from NexCart.
            </p>
          </div>

          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Browse Products
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default SingleProduct;