import { lazy, Suspense, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import usePrefersReducedMotion from "../../hooks/useReducedMotion";

const HeroScene = lazy(() => import("./HeroScene"));

const isDesktop = () =>
  typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

const StaticFallback = () => (
  <div className="flex h-full items-center justify-center">
    <div className="h-48 w-40 rounded-md bg-ink" />
  </div>
);

const Hero = () => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);
  const prefersReduced = usePrefersReducedMotion();
  const show3D = isDesktop() && !prefersReduced;

  return (
    <section ref={ref} className="overflow-hidden border-b border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
        <motion.div
          style={{ y: textY, opacity: fade }}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
            New season edit
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-bold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Considered goods for everyday life.
          </h1>
          <p className="mt-5 max-w-md text-base text-slate-600">
            Electronics, fashion, beauty and home from a catalogue of thousands.
            Clear pricing, honest ratings.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/product" className="site-button rounded-lg px-6 py-3 text-sm">
              Shop all products <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        <motion.div style={{ y: sceneY }} className="relative hidden h-[420px] lg:block" aria-hidden="true">
          {show3D ? (
            <Suspense fallback={<StaticFallback />}>
              <HeroScene />
            </Suspense>
          ) : (
            <StaticFallback />
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
