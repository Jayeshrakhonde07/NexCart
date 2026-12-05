import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import banner from "../assets/banner1.jpg";

const MidBanner = () => {
  return (
    <section className="bg-slate-50 px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
      <div
        className="relative mx-auto flex min-h-[420px] max-w-7xl items-center overflow-hidden rounded-2xl bg-cover bg-center sm:min-h-[480px] md:min-h-[540px] lg:rounded-3xl"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="absolute inset-0 bg-slate-950/70" />
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative z-10 max-w-3xl px-5 py-14 text-white sm:px-10 md:px-14 lg:px-16">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-500/15 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur-sm">
            <Sparkles size={16} />
            Discover the Next Generation
          </span>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Upgrade Your World with{" "}
            <span className="text-blue-400">
              NextCart
            </span>
          </h2>

          <p className="mb-8 max-w-xl text-sm leading-7 text-slate-200 sm:text-base md:text-lg">
            Explore the latest electronics, smart gadgets, and everyday tech
            essentials at prices you'll love. Your next favorite device is just
            a click away.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/product"
              className="site-button gap-2 rounded-xl px-6 py-3.5 text-sm font-bold sm:px-7 sm:text-base"
            >
              Shop Now
              <ArrowRight size={19} />
            </Link>

            <div className="flex items-center gap-2 text-sm text-slate-200">
              <ShieldCheck size={20} className="text-blue-300" />
              Shop with confidence
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidBanner;