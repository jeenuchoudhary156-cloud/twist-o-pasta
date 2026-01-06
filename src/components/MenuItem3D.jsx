import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function MenuItem3D({ item, reverse }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [35, 0]);
  const rotateY = useTransform(
    scrollYProgress,
    [0, 1],
    [reverse ? -30 : 30, 0]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, scale, opacity, y }}
      className={`flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } items-center gap-24`}
    >
      {/* IMAGE */}
      <div className="w-full md:w-1/2 h-[460px] rounded-[3rem] overflow-hidden
        shadow-[0_60px_160px_rgba(0,0,0,0.7)]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover scale-125"
        />
      </div>

      {/* TEXT */}
      <div className="md:w-1/2">
        <h3 className="text-4xl md:text-5xl font-semibold mb-6">
          {item.name}
        </h3>

        <p className="text-white/70 text-lg mb-8 max-w-md leading-relaxed">
          {item.description}
        </p>

        <p className="text-orange-500 text-3xl font-semibold">
          {item.price}
        </p>
      </div>
    </motion.div>
  );
}
