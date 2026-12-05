import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Target,
  Eye,
  ShieldCheck,
  Truck,
  Headphones,
  RefreshCcw,
  ArrowRight,
  Zap,
  Heart,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    description:
      "Shop confidently with quality products selected to deliver value and reliability.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Get your favorite gadgets delivered conveniently right to your doorstep.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "We're here to help with your shopping questions and product concerns.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Shopping",
    description:
      "Enjoy a simple, convenient shopping experience from browsing to checkout.",
  },
];

const About = () => {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-blue-300">
            <Sparkles size={16} />
            Discover NexCart
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
            Shopping Made
            <span className="mt-2 block text-blue-400">
              Simple & Smarter
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Welcome to NexCart, your destination for discovering electronics,
            everyday gadgets, and essential accessories. Find what you need with
            a shopping experience designed around you.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/product"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Who We Are
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Your Everyday Shopping
              <span className="block text-blue-600">Destination</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              At NexCart, we believe online shopping should be easy, enjoyable,
              and accessible. Our goal is to help you discover products that fit
              your needs without making the process complicated.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you're searching for the latest technology, useful
              accessories, or something special for everyday life, NexCart
              brings your shopping journey together in one convenient place.
            </p>

            <Link
              to="/product"
              className="mt-7 inline-flex items-center gap-2 font-bold text-blue-600 transition hover:gap-3 hover:text-indigo-600"
            >
              Browse our collection
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Decorative shopping card */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-blue-200 opacity-70 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                <ShoppingBag size={32} />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-slate-900">
                Everything You Need
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Discover useful products, explore new possibilities, and enjoy a
                smoother online shopping journey.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Heart size={21} />
                </div>
                <div>
                  <p className="font-bold text-slate-800">
                    Made for your needs
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Convenience at every step
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              What Drives Us
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Mission & Vision
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Creating a more convenient and enjoyable way to shop online.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-blue-100 bg-blue-50 p-7 sm:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-200">
                <Target size={27} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Our mission is to make online shopping simple and accessible by
                bringing useful products, an intuitive browsing experience, and
                customer-focused service together in one place.
              </p>
            </article>

            <article className="rounded-3xl border border-purple-100 bg-purple-50 p-7 sm:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-md shadow-purple-200">
                <Eye size={27} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                We envision an online shopping destination where customers can
                discover products effortlessly, make informed choices, and enjoy
                a convenient experience every time they visit.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              The NexCart Difference
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Why Choose NexCart?
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              A convenient shopping experience with your needs in mind.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-blue-700 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-blue-300/20 blur-2xl" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Zap size={28} />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl">
              Ready to Find Your Next Favorite?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
              Explore our collection and discover products that fit your
              lifestyle. Your next great find is just a click away.
            </p>

            <Link
              to="/product"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
