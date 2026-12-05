import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@clerk/react";
import { PackageCheck } from "lucide-react";
import { readJSON } from "../utils/storage";
import { formatPrice } from "../utils/format";

// Tracking is simulated from the order timestamp: there is no courier or backend.
const STAGES = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"];
const DAY = 24 * 60 * 60 * 1000;

const stageFor = (placedAt) => {
  const days = (Date.now() - new Date(placedAt).getTime()) / DAY;
  return Math.min(STAGES.length - 1, Math.floor(days));
};

const Orders = () => {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return null;
  if (!isSignedIn) return <Navigate to="/" replace />;

  const orders = readJSON("nexcart-orders", []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-ink">Your orders</h1>
      <p className="mt-1 text-sm text-slate-500">Demo orders saved on this device. Tracking is simulated.</p>

      {orders.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <PackageCheck className="text-slate-300" size={36} />
          <h2 className="mt-4 text-lg font-semibold text-ink">No orders yet</h2>
          <Link to="/product" className="site-button mt-6 rounded-lg px-5 py-3 text-sm">Start shopping</Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-5">
          {orders.map((o) => {
            const stage = stageFor(o.placedAt);
            return (
              <li key={o.id} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-ink">{o.id}</p>
                    <p className="text-xs text-slate-500">{new Date(o.placedAt).toLocaleDateString()}</p>
                  </div>
                  <p className="font-bold text-ink">{formatPrice(o.total)}</p>
                </div>

                <ol className="mt-5 grid grid-cols-5 gap-1 text-center text-[11px] sm:text-xs">
                  {STAGES.map((label, i) => (
                    <li key={label}>
                      <div className={`mb-2 h-1 rounded-full ${i <= stage ? "bg-ember" : "bg-slate-200"}`} />
                      <span className={i <= stage ? "font-semibold text-ink" : "text-slate-400"}>{label}</span>
                    </li>
                  ))}
                </ol>

                <p className="mt-4 text-sm text-slate-600">
                  {o.items.map((it) => `${it.title} ×${it.quantity}`).join(", ")}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Orders;
