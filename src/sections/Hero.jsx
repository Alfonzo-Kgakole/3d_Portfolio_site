import { useMediaQuery } from "react-responsive";
import Astronaut from "../components/Astronaut";
import HeroText from "../components/HeroText";
import Loader from "../components/Loader";
import ParallexBackground from "../components/ParallexBackground";
import React, { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { easing } from "maath";

function Hero() {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <section className="relative flex items-start justify-center min-h-screen overflow-hidden md:items-start md:justify-start s-space">
      <div className="z-50 inset-0 absolute pointer-events-none">
        <HeroText />
      </div>
      <ParallexBackground />
      <figure className="absolute inset-0 z-40 w-full h-screen">
        <Canvas camera={{ position: [0, 1, 3] }}>
          <Suspense fallback={<Loader />}>
            <Float>
              <Astronaut
                scale={isMobile ? 0.23 : 0.3}
                position={isMobile ? [0, -1.5, 0] : [1.3, -1, 0]}
              />
            </Float>
            <Rig />
          </Suspense>
        </Canvas>
      </figure>
    </section>
  );
}

function Rig() {
  useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta,
    );
  });
  return null;
}

export default Hero;
