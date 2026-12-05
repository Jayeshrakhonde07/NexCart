import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";

export const DataContext = createContext(null);

const CART_STORAGE_KEY = "nexcart-cart";
const LEGACY_CART_KEY = "nextcart-cart";
const API_URL = "https://dummyjson.com/products?limit=0";

const readSavedCart = () => {
  try {
    const saved =
      localStorage.getItem(CART_STORAGE_KEY) ?? localStorage.getItem(LEGACY_CART_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartItems, setCartItems] = useState(readSavedCart);

  const fetchProducts = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL, {
        timeout: 30000,
        signal,
      });

      const products = response.data?.products;

      if (!Array.isArray(products)) {
        throw new Error("Invalid product data received from API.");
      }

      setData(products);
    } catch (err) {
      if (axios.isCancel(err) || err.code === "ERR_CANCELED") {
        return;
      }

      console.error("Failed to fetch products:", err);

      setError(
        err.code === "ECONNABORTED"
          ? "The server is taking too long. Please try again."
          : "Unable to load products. Check your internet connection and retry.",
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts(controller.signal);

    return () => controller.abort();
  }, [fetchProducts]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (err) {
      console.error("Unable to save cart:", err);
    }
  }, [cartItems]);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || product.id === undefined) return;

    const amount = Math.max(1, Math.floor(Number(quantity) || 1));

    setCartItems((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: (Number(item.quantity) || 1) + amount,
              }
            : item,
        );
      }

      return [
        ...previous,
        {
          id: product.id,
          title: product.title,
          price: Number(product.price) || 0,
          image:
            product.thumbnail ||
            product.images?.[0] ||
            product.image ||
            "https://placehold.co/300x300/f1f5f9/64748b?text=Product",
          category: product.category,
          brand: product.brand,
          quantity: amount,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((previous) =>
      previous.filter((item) => item.id !== productId),
    );
  }, []);

  const changeQuantity = useCallback((productId, action) => {
    setCartItems((previous) =>
      previous.map((item) => {
        if (item.id !== productId) return item;

        const current = Number(item.quantity) || 1;

        if (action === "increase") {
          return { ...item, quantity: current + 1 };
        }

        if (action === "decrease" && current > 1) {
          return { ...item, quantity: current - 1 };
        }

        return item;
      }),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + Math.max(0, Number(item.quantity) || 1),
        0,
      ),
    [cartItems],
  );

  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          (Number(item.price) || 0) * Math.max(0, Number(item.quantity) || 1),
        0,
      ),
    [cartItems],
  );

  const value = useMemo(
    () => ({
      data,
      setData,
      fetchProducts: () => fetchProducts(),
      fetchAllProducts: () => fetchProducts(),
      loading,
      error,
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
    }),
    [
      data,
      fetchProducts,
      loading,
      error,
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const getData = () => {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error("getData must be used inside a DataProvider.");
  }

  return context;
};

export default DataContext;
