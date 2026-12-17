import React, { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "@/components/globe";
import CopyEmailButton from "@/components/CopyEmailButton";
import FrameWorks from "@/components/FrameWorks";

function About() {
  const grid2Container = useRef();
  return (
    <section className="s-space section-spacing">
      <h1 className="text-heading">About Me</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-72 mt-12">
        {/* Grid 1  */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="/assets/coding-pov.png"
            className="absolute scale-[1.75] -right-20 -top-4 md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext">Hi, I'm Alfonzo Kgakole</p>
            <p className="subtext">
              Over the last 4 years, I developed my frontend and backend dev
              skills to deliver dynamic and software and web applications.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-evets-none -bottom-4 h-1/2 sm:h-1/3 bg-linear-to-t from-indigo" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-5xl text-gray-500 capitalize">
              code is craft
            </p>
            <Card
              containerRef={grid2Container}
              text="Mobile Dev"
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
            />
            <Card
              containerRef={grid2Container}
              text="Web Dev"
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
            />
            <Card
              containerRef={grid2Container}
              text="Web Design"
              style={{ rotate: "90deg", top: "30%", left: "70%" }}
            />
            <Card
              containerRef={grid2Container}
              text="Design Patterns"
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
            />
            <Card
              containerRef={grid2Container}
              text="Design Prainciples"
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
            />
            <Card
              containerRef={grid2Container}
              image="/assets/logos/vitejs.svg"
              style={{ rotate: "30deg", top: "70%", left: "20%" }}
            />
            <Card
              containerRef={grid2Container}
              image="/assets/logos/sqlite.svg"
              style={{ rotate: "30deg", top: "5%", left: "40%" }}
            />
            <Card
              containerRef={grid2Container}
              image="/assets/logos/react.svg"
              style={{ rotate: "33deg", top: "28%", left: "88%" }}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              I'm based In Botswana, and open to romote work worldwide
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Do you want to start a project together
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headText">Tech Stack</p>
            <p className="subtext">
              I specialize in a variety of languages, frameworks, and tools taht
              allow me to build robust and scalable applications
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full inset-s-[50%] md:scale-125">
            <FrameWorks />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
