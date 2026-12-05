import { useCallback, useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import axios from "axios";
import { ToastContainer } from "react-toastify";

import Home from "./pages/Home";
import Product from "./pages/Product";
import SingleProduct from "./pages/SingleProduct";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";
import ScrollProgress from "./components/common/ScrollProgress";
import PageTransition from "./components/common/PageTransition";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const AppContent = () => {
  const [location, setLocation] = useState(null);
  const [openDropDown, setOpenDropDown] = useState(false);
  const [locationError, setLocationError] = useState("");

  const currentPage = useLocation();

  const getLocation = useCallback(() => {
    setLocationError("");

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await axios.get(
            "https://nominatim.openstreetmap.org/reverse",
            {
              params: {
                lat: coords.latitude,
                lon: coords.longitude,
                format: "jsonv2",
              },
              timeout: 10000,
            },
          );

          setLocation(response.data.address ?? null);
          setLocationError("");
          setOpenDropDown(false);
        } catch (error) {
          console.error("Unable to fetch address:", error);
          setLocationError("Unable to find your address. Please try again.");
        }
      },
      (error) => {
        const messages = {
          1: "Location permission was denied. Please allow location access.",
          2: "Your location is currently unavailable.",
          3: "Location request timed out. Please try again.",
        };

        setLocationError(
          messages[error.code] || "Unable to detect your location.",
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [currentPage.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar
        location={location}
        getLocation={getLocation}
        openDropDown={openDropDown}
        setopenDropDown={setOpenDropDown}
      />

      {locationError && (
        <div
          role="status"
          className="mx-auto mt-3 w-full max-w-7xl px-4 text-sm text-red-600"
        >
          {locationError}
        </div>
      )}

      <main className="w-full flex-1">
        <PageTransition key={currentPage.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route
            path="/products"
            element={<Navigate to="/product" replace />}
          />
          <Route path="/product/:id" element={<SingleProduct />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/cart"
            element={<Cart location={location} getLocation={getLocation} />}
          />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders" element={<Orders />} />

          <Route
            path="*"
            element={
              <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
                <h1 className="text-6xl font-extrabold text-blue-700">404</h1>
                <h2 className="mt-4 text-2xl font-bold text-slate-900">
                  Page Not Found
                </h2>
                <p className="mt-2 text-slate-500">
                  The page you're looking for doesn't exist.
                </p>
                <Link
                  to="/"
                  className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:shadow-lg"
                >
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
        </PageTransition>
      </main>

      <Footer />
      <ToastContainer position="bottom-right" autoClose={2500} />
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
