import React from "react";
import { Truck, ShieldCheck, RotateCcw, Headset } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Fast & Free Shipping",
    description: "Convenient delivery on eligible orders",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Shop with confidence every time",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Simple returns on eligible products",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description: "We're here when you need us",
  },
];

const Features = () => {
  return (
    <section className="border-y border-slate-200/80 bg-white px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {features.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="group flex items-center gap-4 rounded-2xl p-4 transition duration-300 hover:bg-slate-50 sm:p-5"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
              <Icon size={26} strokeWidth={1.8} />
            </div>

            <div>
              <h3 className="font-heading text-base font-bold text-slate-900">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-5 text-slate-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
