import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import logo from "../assets/logo.png";

export default function HeroSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id="home" ref={ref} className="relative h-screen overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <motion.video
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* HERO CONTENT */}
      <motion.div
        style={{ opacity: heroOpacity }}
       className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-24"

      >
        {/* LOGO ENTRY ANIMATION */}
        <motion.img
          src={logo}
          alt="Twist-O-Pasta Logo"
          className="w-20 md:w-24 mb-6"
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        />

        {/* TAGLINE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
        >
          DESI MOOD,<br />
          <span className="text-orange-500">ITALIAN FOOD</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg md:text-xl text-white/80 mb-10 max-w-xl"
        >
          Hand-crafted, served fresh.
        </motion.p>

        <motion.a
          href="https://wa.me/916377314402"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="bg-orange-600 hover:bg-orange-700 transition px-12 py-4 rounded-full text-lg font-semibold shadow-xl"
        >
          Order Now
        </motion.a>
      </motion.div>

    </section>
  );
}
