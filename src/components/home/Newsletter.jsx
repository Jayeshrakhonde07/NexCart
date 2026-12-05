import { useState } from "react";
import { toast } from "react-toastify";

// Demo only: the address is validated but not sent anywhere (no backend).
const Newsletter = () => {
  const [email, setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Enter a valid email address.");
      return;
    }
    toast.success("Thanks! (Demo: nothing was stored.)");
    setEmail("");
  };

  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-ink">Get new arrivals first</h2>
          <p className="mt-1 text-sm text-slate-500">One email a week. Unsubscribe anytime.</p>
        </div>
        <form onSubmit={submit} className="flex w-full max-w-md gap-2">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm"
          />
          <button type="submit" className="site-button rounded-lg px-5 py-3 text-sm">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
