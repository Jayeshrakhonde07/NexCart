import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

const TEXT = "Every piece is chosen for quality, priced honestly and delivered with care.";

const Word = ({ word, range, progress }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
};

// Words light up one by one as the section scrolls through the viewport.
const Statement = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = TEXT.split(" ");

  return (
    <section ref={ref} className="bg-ink px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Our promise</p>
        <p className="font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
          {reduce
            ? TEXT
            : words.map((w, i) => (
                <Word
                  key={i}
                  word={w}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                />
              ))}
        </p>
      </div>
    </section>
  );
};

export default Statement;
