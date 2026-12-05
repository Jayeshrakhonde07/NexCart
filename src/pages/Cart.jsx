import React, { useEffect, useMemo, useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MapPin,
  UserRound,
  Phone,
  MapPinned,
  NotebookText,
  Truck,
  ShieldCheck,
  Tag,
  CheckCircle2,
  Package,
} from "lucide-react";

import emptyCart from "../assets/empty-cart.png";
import useRequireAuth from "../hooks/useRequireAuth";

const HANDLING_CHARGE = 5;
const DELIVERY_CHARGE = 0;

const Cart = ({ location, getLocation }) => {
  const { cartItem = [], updateQuantity, deleteItem, clearCart } = useCart();

  const navigate = useNavigate();
  const requireAuth = useRequireAuth();

  const [address, setAddress] = useState({
    fullName: "",
    street: "",
    state: location?.state || "",
    postcode: location?.postcode || "",
    country: location?.country || "",
    phone: "",
  });

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");

  useEffect(() => {
    setAddress((previous) => ({
      ...previous,
      state: location?.state || previous.state,
      postcode: location?.postcode || previous.postcode,
      country: location?.country || previous.country,
    }));
  }, [location]);

  const itemCount = useMemo(
    () =>
      cartItem.reduce((total, item) => total + Number(item.quantity || 0), 0),
    [cartItem],
  );

  const itemsTotal = useMemo(
    () =>
      cartItem.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 0),
        0,
      ),
    [cartItem],
  );

  // Keep the promo discount in sync when the cart changes.
  useEffect(() => {
    if (appliedPromo === "NEX10") {
      setDiscount(Number((itemsTotal * 0.1).toFixed(2)));
    }
  }, [itemsTotal, appliedPromo]);

  const grandTotal = Math.max(
    0,
    itemsTotal + DELIVERY_CHARGE + HANDLING_CHARGE - discount,
  );

  const handleAddressChange = (event) => {
    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePromo = () => {
    const code = promoCode.trim().toUpperCase();

    if (!code) {
      window.alert("Please enter a promo code.");
      return;
    }

    if (code === "NEX10") {
      const promoDiscount = Number((itemsTotal * 0.1).toFixed(2));

      setDiscount(promoDiscount);
      setAppliedPromo(code);

      window.alert("Promo code applied! You saved 10%.");
    } else {
      setDiscount(0);
      setAppliedPromo("");
      window.alert("Invalid promo code.");
    }
  };

  const removePromo = () => {
    setDiscount(0);
    setAppliedPromo("");
    setPromoCode("");
    window.alert("Promo code removed.");
  };

  const handleCheckout = (event) => {
    event.preventDefault();

    if (cartItem.length === 0) {
      window.alert("Your cart is empty.");
      return;
    }

    if (!address.fullName.trim()) {
      window.alert("Please enter your full name.");
      return;
    }

    if (!address.street.trim()) {
      window.alert("Please enter your delivery address.");
      return;
    }

    if (!address.state.trim()) {
      window.alert("Please enter your state.");
      return;
    }

    if (!address.postcode.trim()) {
      window.alert("Please enter your postal code.");
      return;
    }

    if (!address.country.trim()) {
      window.alert("Please enter your country.");
      return;
    }

    if (!/^[0-9+\-\s()]{7,16}$/.test(address.phone.trim())) {
      window.alert("Please enter a valid phone number.");
      return;
    }

    requireAuth(() =>
      navigate("/checkout", {
        state: {
          cartItem,
          address,
          itemsTotal,
          deliveryCharge: DELIVERY_CHARGE,
          handlingCharge: HANDLING_CHARGE,
          discount,
          grandTotal,
          appliedPromo,
        },
      }),
    );
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-blue-700">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link
            to="/product"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-50">
                <ShoppingBag size={15} />
                Your Shopping Bag
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                My Cart
              </h1>

              <p className="mt-3 text-sm text-blue-100 sm:text-base">
                Review your items and prepare your order for checkout.
              </p>
            </div>

            {cartItem.length > 0 && (
              <div className="w-fit rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-white backdrop-blur-sm">
                <p className="text-2xl font-bold">{itemCount}</p>
                <p className="text-xs text-blue-100">
                  {itemCount === 1 ? "Item in your cart" : "Items in your cart"}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {cartItem.length === 0 ? (
          <section className="flex min-h-[430px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
            <img
              src={emptyCart}
              alt="Your shopping cart is empty"
              className="mb-5 h-48 w-48 object-contain sm:h-60 sm:w-60"
            />

            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Your Cart Is Empty
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
              You haven't added any products yet. Explore NexCart and discover
              something you'll love.
            </p>

            <button
              type="button"
              onClick={() => navigate("/product")}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <ShoppingBag size={18} />
              Start Shopping
              <ArrowRight size={17} />
            </button>
          </section>
        ) : (
          <form
            onSubmit={handleCheckout}
            className="grid grid-cols-1 items-start gap-7 lg:grid-cols-3"
          >
            {/* Cart Items */}
            <section className="space-y-5 lg:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Cart Items
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {cartItem.length} product
                    {cartItem.length !== 1 ? "s" : ""} · {itemCount} total item
                    {itemCount !== 1 ? "s" : ""}
                  </p>
                </div>

                {typeof clearCart === "function" && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm("Remove all items from your cart?")) {
                        clearCart();
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-500 transition hover:text-red-700"
                  >
                    <Trash2 size={16} />
                    Clear Cart
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {cartItem.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        <Link
                          to={`/product/${item.id}`}
                          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2 sm:h-28 sm:w-28"
                        >
                          <img
                            src={
                              item.image ||
                              "https://placehold.co/300x300/f1f5f9/64748b?text=Product"
                            }
                            alt={item.title || "Product"}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <Link
                            to={`/product/${item.id}`}
                            className="line-clamp-2 text-sm font-bold leading-6 text-slate-800 hover:text-blue-700 sm:text-base"
                          >
                            {item.title}
                          </Link>

                          <p className="mt-2 text-lg font-extrabold text-blue-700">
                            ${Number(item.price || 0).toFixed(2)}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            Price per item
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
                        <div className="inline-flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.title}`}
                            onClick={() => updateQuantity(item.id, "decrease")}
                            disabled={Number(item.quantity) <= 1}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Minus size={15} />
                          </button>

                          <span className="min-w-5 text-center text-sm font-bold text-slate-800">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.title}`}
                            onClick={() => updateQuantity(item.id, "increase")}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-blue-700"
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <p className="text-sm font-bold text-slate-800">
                          $
                          {(
                            Number(item.price || 0) * Number(item.quantity || 0)
                          ).toFixed(2)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteItem(item.id)}
                        aria-label={`Remove ${item.title} from cart`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-500 sm:self-center"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Delivery Information */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-6 flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <MapPinned size={21} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Delivery Information
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Enter the details for your delivery.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor="fullName">
                      Full Name
                    </label>

                    <div className="relative">
                      <UserRound
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={address.fullName}
                        onChange={handleAddressChange}
                        className={`${inputClass} pl-10`}
                        required
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor="street">
                      Street Address
                    </label>

                    <div className="relative">
                      <MapPin
                        size={18}
                        className="absolute left-3 top-3.5 text-slate-400"
                      />

                      <textarea
                        id="street"
                        name="street"
                        rows={3}
                        autoComplete="street-address"
                        placeholder="House number, street, area, landmark"
                        value={address.street}
                        onChange={handleAddressChange}
                        className={`${inputClass} resize-y pl-10`}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="state">
                      State
                    </label>

                    <input
                      id="state"
                      name="state"
                      type="text"
                      autoComplete="address-level1"
                      placeholder="Enter your state"
                      value={address.state}
                      onChange={handleAddressChange}
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="postcode">
                      Postal Code
                    </label>

                    <input
                      id="postcode"
                      name="postcode"
                      type="text"
                      autoComplete="postal-code"
                      placeholder="Enter postal code"
                      value={address.postcode}
                      onChange={handleAddressChange}
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="country">
                      Country
                    </label>

                    <input
                      id="country"
                      name="country"
                      type="text"
                      autoComplete="country-name"
                      placeholder="Enter your country"
                      value={address.country}
                      onChange={handleAddressChange}
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="phone">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={address.phone}
                        onChange={handleAddressChange}
                        className={`${inputClass} pl-10`}
                        required
                      />
                    </div>
                  </div>
                </div>

                {typeof getLocation === "function" && (
                  <button
                    type="button"
                    onClick={getLocation}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                  >
                    <MapPin size={17} />
                    Detect Location
                  </button>
                )}
              </section>
            </section>

            {/* Bill Details */}
            <aside className="lg:sticky lg:top-24">
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="bg-blue-700 px-6 py-5 text-white">
                  <h2 className="text-xl font-bold">Bill Details</h2>
                  <p className="mt-1 text-sm text-blue-100">
                    Review your order total.
                  </p>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-500">
                      <NotebookText size={17} />
                      Items Total
                    </span>

                    <span className="font-semibold text-slate-800">
                      ${itemsTotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-500">
                      <Truck size={18} />
                      Delivery Charge
                    </span>

                    <span className="font-semibold text-emerald-600">
                      {DELIVERY_CHARGE === 0
                        ? "FREE"
                        : `$${DELIVERY_CHARGE.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-500">
                      <Package size={17} />
                      Handling Charge
                    </span>

                    <span className="font-semibold text-slate-800">
                      ${HANDLING_CHARGE.toFixed(2)}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="flex items-center gap-2 text-emerald-600">
                        <Tag size={17} />
                        Promo Discount
                      </span>

                      <span className="font-semibold text-emerald-600">
                        -${discount.toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-dashed border-slate-200 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-bold text-slate-900">
                        Grand Total
                      </span>

                      <span className="text-2xl font-extrabold text-blue-700">
                        ${grandTotal.toFixed(2)}
                      </span>
                    </div>

                    <p className="mt-1 text-right text-xs text-slate-400">
                      Final charges depend on your store's checkout setup.
                    </p>
                  </div>

                  {/* Promo Code */}
                  <div>
                    <label
                      htmlFor="promoCode"
                      className="mb-3 block text-sm font-bold text-slate-800"
                    >
                      Apply Promo Code
                    </label>

                    {appliedPromo ? (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <CheckCircle2
                            size={19}
                            className="shrink-0 text-emerald-600"
                          />

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-emerald-700">
                              {appliedPromo}
                            </p>

                            <p className="text-xs text-emerald-600">
                              10% discount applied
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={removePromo}
                          className="text-xs font-semibold text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          id="promoCode"
                          type="text"
                          value={promoCode}
                          onChange={(event) => setPromoCode(event.target.value)}
                          placeholder="Enter code"
                          className={`${inputClass} min-w-0`}
                        />

                        <button
                          type="button"
                          onClick={handlePromo}
                          className="rounded-xl border border-slate-200 px-4 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                        >
                          Apply
                        </button>
                      </div>
                    )}

                    {!appliedPromo && (
                      <p className="mt-2 text-xs text-slate-400">
                        Demo promo code: NEX10
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Proceed to Checkout
                    <ArrowRight size={18} />
                  </button>

                  <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3">
                    <ShieldCheck
                      size={19}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />

                    <p className="text-xs leading-5 text-slate-500">
                      Your delivery information is used to prepare your order.
                      Online payment requires a configured payment provider.
                    </p>
                  </div>
                </div>
              </section>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
};

export default Cart;