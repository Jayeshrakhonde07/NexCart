import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MapPin } from "lucide-react";
import { useCart } from "../context/CartContext";
import { readJSON, writeJSON } from "../utils/storage";

const Checkout = () => {
  const { state } = useLocation();
  const { clearCart } = useCart();
  const [payment, setPayment] = useState("cod");
  const [orderId, setOrderId] = useState("");

  if (!state?.cartItem?.length && !orderId) {
    return <Navigate to="/cart" replace />;
  }

  if (orderId) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={34} />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-slate-900">Order Placed!</h1>
          <p className="mt-2 text-sm text-slate-500">
            Your order <span className="font-bold text-slate-800">{orderId}</span> has been
            received. This is a demo checkout, so no payment was taken.
          </p>
          <Link
            to="/orders"
            className="mt-4 inline-block text-sm font-semibold text-ink underline"
          >
            Track this order
          </Link>
          <Link
            to="/product"
            className="site-button mt-6 rounded-xl px-6 py-3 text-sm font-bold"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  const { cartItem, address, itemsTotal, deliveryCharge, handlingCharge, discount, grandTotal } =
    state;

  const placeOrder = () => {
    const id = `NC${Date.now().toString().slice(-8)}`;
    // Demo checkout: the order is saved on this device only (no backend, no payment taken).
    const orders = readJSON("nexcart-orders", []);
    writeJSON("nexcart-orders", [
      {
        id,
        placedAt: new Date().toISOString(),
        items: cartItem,
        address,
        payment,
        total: grandTotal,
      },
      ...orders,
    ]);
    setOrderId(id);
    clearCart();
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link
          to="/cart"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-indigo-700"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </Link>

        <h1 className="text-3xl font-extrabold text-slate-900">Checkout</h1>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <section className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-bold text-slate-900">
                <MapPin size={18} className="text-blue-600" />
                Delivering to
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {address.fullName}
                <br />
                {address.street}
                <br />
                {address.state}, {address.postcode}, {address.country}
                <br />
                {address.phone}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-slate-900">Items</h2>
              <ul className="mt-4 divide-y divide-slate-100">
                {cartItem.map((item) => (
                  <li key={item.id} className="flex items-center gap-4 py-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-14 w-14 rounded-lg bg-slate-50 object-contain"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-slate-800">
                      ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-slate-900">Payment method</h2>
              <div className="mt-4 space-y-2">
                {[
                  { value: "cod", label: "Cash on Delivery" },
                  { value: "upi", label: "UPI (demo)" },
                  { value: "card", label: "Card (demo)" },
                ].map((m) => (
                  <label
                    key={m.value}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-700 hover:bg-blue-50"
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === m.value}
                      onChange={() => setPayment(m.value)}
                      className="h-4 w-4 accent-blue-600"
                    />
                    {m.label}
                  </label>
                ))}
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="font-bold text-slate-900">Order Summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items</span>
                <span>${itemsTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span>{deliveryCharge === 0 ? "FREE" : `$${deliveryCharge.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Handling</span>
                <span>${handlingCharge.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-base font-extrabold text-slate-900">
                <span>Total</span>
                <span className="text-blue-700">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={placeOrder}
              className="site-button mt-5 w-full rounded-xl px-5 py-3.5 text-sm font-bold"
            >
              Place Order
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Checkout;