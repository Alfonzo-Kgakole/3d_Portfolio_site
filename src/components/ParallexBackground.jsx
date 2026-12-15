import React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion"; // [FIX 1] Removed unused `damp` import from Three.js

function ParallexBackground() {
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const mountain3Y = useTransform(smoothProgress, [0, 0.5], ["0%", "70%"]);
  const mountain2Y = useTransform(smoothProgress, [0, 0.5], ["0%", "30%"]);
  const mountain1Y = useTransform(smoothProgress, [0, 0.5], ["0%", "0%"]);
  const planetsX = useTransform(smoothProgress, [0, 0.5], ["0%", "-20%"]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="relative h-screen w-full">
        {/* Background sky — [FIX 5] Changed `-z-50` to `z-0` */}
        <div
          className="absolute inset-0 z-0 h-full w-full"
          style={{
            backgroundImage: "url(/assets/sky.jpg)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
          }}
        />

        <motion.div
          className="absolute inset-0 z-10 h-full w-full"
          style={{
            backgroundImage: "url(/assets/planets.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            x: planetsX,
          }}
        />

        <motion.div
          className="absolute inset-0 z-20 h-full w-full"
          style={{
            backgroundImage: "url(/assets/mountain-3.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain3Y,
          }}
        />

        <motion.div
          className="absolute inset-0 z-30 h-full w-full"
          style={{
            backgroundImage: "url(/assets/mountain-2.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain2Y,
          }}
        />

        <motion.div
          className="absolute inset-0 z-40 h-full w-full"
          style={{
            backgroundImage: "url(/assets/mountain-1.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain1Y,
          }}
        />

        <div className="absolute inset-0 z-40 bg-black/40" />
      </div>
    </div>
  );
}

export default ParallexBackground;