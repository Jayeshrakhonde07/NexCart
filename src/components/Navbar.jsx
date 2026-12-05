import { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  MapPin,
  Menu,
  ShoppingCart,
  X,
  ChevronDown,
  Home,
  Package,
  Info,
  Mail,
  LocateFixed,
  Heart,
} from "lucide-react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";
import { DataContext } from "../context/DataContext";
import { useShop } from "../context/ShopContext";

const navigation = [
  { name: "Home", path: "/", icon: Home },
  { name: "Products", path: "/product", icon: Package },
  { name: "Orders", path: "/orders", icon: Package },
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
];

const Navbar = ({ location, getLocation, openDropDown, setopenDropDown }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount = 0 } = useContext(DataContext);
  const { wishlist } = useShop();

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setopenDropDown(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen, setopenDropDown]);

  const closeMenu = () => {
    setMenuOpen(false);
    setopenDropDown(false);
  };

  const locationText = location
    ? [
        location.city || location.town || location.village || location.county,
        location.state,
      ]
        .filter(Boolean)
        .join(", ")
    : "Set your location";

  const fullAddress = location
    ? [
        location.road,
        location.suburb,
        location.city || location.town || location.village,
        location.state,
        location.postcode,
      ]
        .filter(Boolean)
        .join(", ")
    : "Set your location to help with delivery.";

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
    }`;

  const WishlistLink = ({ mobile = false }) => (
    <Link
      to="/wishlist"
      onClick={closeMenu}
      aria-label={`Wishlist, ${wishlist.length} items`}
      className={`relative flex shrink-0 items-center rounded-xl text-slate-700 transition hover:bg-slate-100 hover:text-ink ${
        mobile ? "w-full gap-3 px-3 py-3.5" : "h-10 w-10 justify-center"
      }`}
    >
      <Heart size={20} />
      {!mobile && wishlist.length > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-ember px-1 text-[10px] font-bold leading-none text-white">
          {wishlist.length}
        </span>
      )}
      {mobile && <span className="text-sm font-semibold">Wishlist ({wishlist.length})</span>}
    </Link>
  );

  const CartLink = ({ mobile = false }) => (
    <Link
      to="/cart"
      onClick={closeMenu}
      aria-label={`Shopping cart, ${cartCount} items`}
      className={`relative flex shrink-0 items-center rounded-xl text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 ${
        mobile ? "w-full gap-3 px-3 py-3.5" : "h-10 w-10 justify-center"
      }`}
    >
      <span className="relative flex shrink-0">
        <ShoppingCart size={21} />

        {cartCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-blue-600 px-1 text-[10px] font-extrabold leading-none text-white">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        )}
      </span>

      {mobile && (
        <>
          <span className="text-sm font-semibold">Shopping Cart</span>
          <span className="ml-auto rounded-full bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700">
            {cartCount}
          </span>
        </>
      )}
    </Link>
  );

  const LocationControl = ({ mobile = false }) => (
    <div className={mobile ? "relative" : "relative hidden xl:block"}>
      <button
        type="button"
        onClick={() => setopenDropDown(!openDropDown)}
        aria-expanded={openDropDown}
        className={
          mobile
            ? "flex w-full items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-left"
            : "flex max-w-[190px] items-center gap-2 rounded-xl px-2 py-2 text-left transition hover:bg-slate-50"
        }
      >
        <MapPin size={20} className="shrink-0 text-blue-600" />

        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Deliver to
          </span>
          <span className="block truncate text-xs font-bold text-slate-700">
            {locationText}
          </span>
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-slate-500 transition-transform ${
            openDropDown ? "rotate-180" : ""
          }`}
        />
      </button>

      {openDropDown && (
        <div
          className={
            mobile
              ? "mt-2 rounded-xl border border-slate-200 bg-white p-3"
              : "absolute right-0 top-full z-[70] mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
          }
        >
          <p className="mb-1 font-heading font-bold text-slate-900">
            Your location
          </p>

          <p className="mb-4 break-words text-sm leading-6 text-slate-500">
            {fullAddress}
          </p>

          <button
            type="button"
            onClick={() => {
              setopenDropDown(false);
              getLocation();
            }}
            className="site-button flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
          >
            <LocateFixed size={17} />
            Detect my location
          </button>
        </div>
      )}
    </div>
  );

  const AccountActions = ({ mobile = false }) => (
    <div className={mobile ? "space-y-3" : "hidden items-center gap-2 sm:flex"}>
      <Show when="signed-out">
        <SignInButton>
          <button
            type="button"
            className={
              mobile
                ? "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                : "whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700 md:px-3"
            }
          >
            Login
          </button>
        </SignInButton>

        <SignUpButton>
          <button
            type="button"
            className={
              mobile
                ? "site-button w-full rounded-xl px-4 py-3 text-sm font-bold"
                : "site-button whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-bold md:px-4"
            }
          >
            {mobile ? "Create account" : "Sign up"}
          </button>
        </SignUpButton>
      </Show>

      <Show when="signed-in">
        <div className={mobile ? "flex items-center gap-3 px-3 py-2" : ""}>
          <UserButton />
          {mobile && (
            <span className="text-sm font-semibold text-slate-700">
              Your account
            </span>
          )}
        </div>
      </Show>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-8">
          {/* Logo */}

          <div className="flex items-center gap-6">
            <Link
              to="/"
              onClick={closeMenu}
              aria-label="NextCart home"
              className="flex shrink-0 items-center gap-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-extrabold text-white shadow-md shadow-blue-500/20">
                N
              </span>

              <span className="font-heading text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                NextCart<span className="text-blue-600">.</span>
              </span>
            </Link>

            {/* Location immediately after logo on desktop */}
            <LocationControl />
          </div>

          <div className="flex items-center gap-4">
            {/* Navigation links */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 xl:flex"
            >
              {navigation.map(({ name, path }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/"}
                  className={navLinkClass}
                >
                  {name}
                </NavLink>
              ))}
            </nav>
            {/* Cart, authentication and mobile menu */}
            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
              <WishlistLink />
              <CartLink />

              <AccountActions />

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 xl:hidden"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={closeMenu}
        className={`fixed inset-0 z-50 bg-slate-950/50 transition-opacity duration-300 xl:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Left sliding drawer */}
      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-y-0 left-0 z-[60] flex w-[min(86vw,340px)] flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none xl:hidden ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="sticky top-0 z-10 flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5">
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="NextCart home"
            className="flex items-center gap-2.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-extrabold text-white shadow-md shadow-blue-500/20">
              N
            </span>

            <span className="font-heading text-xl font-extrabold tracking-tight text-slate-900">
              NextCart<span className="text-blue-600">.</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        <div className="relative px-4 pt-5">
          <LocationControl mobile />
        </div>

        <nav aria-label="Mobile main navigation" className="flex-1 px-4 py-5">
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
            Menu
          </p>

          <div className="space-y-1.5">
            {navigation.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                  }`
                }
              >
                <Icon size={19} />
                {name}
              </NavLink>
            ))}

            <WishlistLink mobile />
            <CartLink mobile />
          </div>

          <div className="my-5 border-t border-slate-100" />

          <div className="px-1 sm:hidden">
            <AccountActions mobile />
          </div>

          <div className="hidden px-1 sm:block xl:hidden">
            <AccountActions mobile />
          </div>
        </nav>

        <div className="shrink-0 border-t border-slate-100 px-5 py-4">
          <p className="text-center text-xs text-slate-400">
            Your everyday electronics destination.
          </p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
