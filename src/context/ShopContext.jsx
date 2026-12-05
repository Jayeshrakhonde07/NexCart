import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { readJSON, writeJSON } from "../utils/storage";

// Wishlist and recently viewed products. Stored on this device only (localStorage).
const ShopContext = createContext(null);

const WISHLIST_KEY = "nexcart-wishlist";
const RECENT_KEY = "nexcart-recently-viewed";
const MAX_RECENT = 12;

const slim = (p) => ({
  id: p.id,
  title: p.title,
  price: p.price,
  thumbnail: p.thumbnail || p.images?.[0],
  category: p.category,
  brand: p.brand,
  rating: p.rating,
  discountPercentage: p.discountPercentage,
});

export const ShopProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => readJSON(WISHLIST_KEY, []));
  const [recent, setRecent] = useState(() => readJSON(RECENT_KEY, []));

  useEffect(() => writeJSON(WISHLIST_KEY, wishlist), [wishlist]);
  useEffect(() => writeJSON(RECENT_KEY, recent), [recent]);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [slim(product), ...prev],
    );
  }, []);

  const isWishlisted = useCallback(
    (id) => wishlist.some((p) => p.id === id),
    [wishlist],
  );

  const trackView = useCallback((product) => {
    if (!product?.id) return;
    setRecent((prev) =>
      [slim(product), ...prev.filter((p) => p.id !== product.id)].slice(0, MAX_RECENT),
    );
  }, []);

  const value = useMemo(
    () => ({ wishlist, toggleWishlist, isWishlisted, recent, trackView }),
    [wishlist, toggleWishlist, isWishlisted, recent, trackView],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

// eslint-disable-next-line react/only-export-components
export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside a ShopProvider.");
  return ctx;
};
