import React, { useState } from "react";

import Data from "../data.json";
import type { Technology as TechnologyType } from "../typescript/space";

/*
  Framer Motion
*/
import { motion, AnimatePresence } from "framer-motion";

// ✅ CHANGED: import the images so Vite bundles them correctly on deploy
import launchVehiclePortrait from "../assets/technology/image-launch-vehicle-portrait.jpg";
import launchVehicleLandscape from "../assets/technology/image-launch-vehicle-landscape.jpg";
import spaceportPortrait from "../assets/technology/image-spaceport-portrait.jpg";
import spaceportLandscape from "../assets/technology/image-spaceport-landscape.jpg";
import capsulePortrait from "../assets/technology/image-space-capsule-portrait.jpg";
import capsuleLandscape from "../assets/technology/image-space-capsule-landscape.jpg";

const Technology: React.FC = () => {
  /*
    UPDATED:
    Track:
    - active slide index
    - animation direction

    direction:
    1  => next slide
    -1 => previous slide
  */
  const [[activeIndex, direction], setActiveIndex] = useState([0, 0]);

  /*
    Current active technology
  */
  const technology = Data.technology[activeIndex] as TechnologyType;

  // ✅ CHANGED: map imported images to the existing JSON order
  const technologyImages = [
    {
      portrait: launchVehiclePortrait,
      landscape: launchVehicleLandscape,
    },
    {
      portrait: spaceportPortrait,
      landscape: spaceportLandscape,
    },
    {
      portrait: capsulePortrait,
      landscape: capsuleLandscape,
    },
  ];

  /*
     UPDATED:
    Handle button click
    Also determines animation direction
  */
  const handleButtonClick = (index: number) => {
    setActiveIndex([
      index,

      /*
        Determine if user clicked:
        - next slide
        - previous slide
      */
      index > activeIndex ? 1 : -1,
    ]);
  };

  /*
  UPDATED:
    Dynamic slide variants

    NEXT:
    - enters from bottom
    - exits through top

    PREVIOUS:
    - enters from top
    - exits through bottom
  */
  const slideVariants = {
    /*
    
      Dynamic enter animation
    */
    enter: (direction: number) => ({
      /*
        NEXT => from bottom
        PREVIOUS => from top
      */
      y: direction > 0 ? "100vh" : "-100vh",

      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),

    /*
      Active slide
    */
    center: {
      y: 0,
      opacity: 1,
      position: "relative" as const,
      width: "100%",
    },

    /*
      Dynamic exit animation
    */
    exit: (direction: number) => ({
      /*
        NEXT => exit to top
        PREVIOUS => exit to bottom
      */
      y: direction > 0 ? "-100vh" : "100vh",

      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),
  };

  return (
    <div
      className="
        min-h-screen
        overflow-hidden
        bg-cover
        bg-center
        bg-no-repeat

        bg-[url('/src/assets/technology/background-technology-mobile.jpg')]
        md:bg-[url('/src/assets/technology/background-technology-tablet.jpg')]
        lg:bg-[url('/src/assets/technology/background-technology-desktop.jpg')]
      "
    >
      <div className="relative w-93.75 md:w-3xl lg:w-360 flex flex-col gap-2 lg:pl-40 lg:pr-0 lg:py-30 md:py-10 md:px-0 pt-20 pb-12 px-0 items-end">
        <div className="flex flex-col gap-6 md:items-start lg:my-20 md:mt-35 md:mb-20 mb-15 mt-5 md:pl-10 md:text-start md:justify-start w-full items-center">
          <h3 className="flex flex-row lg:gap-6 gap-6 md:gap-3.5 font-barlow lg:text-[28px] md:text-[20px] tracking-[15%] lg:tracking-[4.72px] text-[#FFFFFF]/25 text-[16px] font-bold items-start ">
            03
            <span className="lg:tracking-[4px] tracking-[15%] lg:font-normal text-[#FFFFFF] uppercase md:font-light font-extralight ">
              Space Launch 101{" "}
            </span>
          </h3>
        </div>

        <div className="relative overflow-hidden ">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={slideVariants}
              custom={direction}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                y: {
                  type: "spring",
                  stiffness: 70,
                  damping: 18,
                },
                opacity: {
                  duration: 0.35,
                },
              }}
              className="
                flex
                flex-col-reverse
                gap-8
                md:gap-8
                lg:flex-row
                lg:items-center
                lg:justify-start
                lg:gap-6
                lg:w-318.75
                w-full
              "
            >
              {/* LEFT SIDE/BOTTOM SIDE */}
              <div className="w-full lg:w-auto flex flex-col lg:flex-row items-center lg:items-start lg:gap-16 md:gap-10 gap-10 ">
                {/* DESKTOP BUTTONS */}
                <div className="hidden lg:flex flex-col gap-8 items-start">
                  {Data.technology.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      /*
                       CLICK HANDLER
                      */
                      onClick={() => handleButtonClick(index)}
                      className={`
                        w-20
                        h-20
                        rounded-full
                        text-[32px] font-bellefair font-normal
                        transition-colors
                        duration-200

                        ${
                          index === activeIndex
                            ? "bg-white text-[#0B0D17]"
                            : "border border-[#FFFFFF]/25 text-white bg-transparent"
                        }
                      `}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                {/* MOBILE BUTTONS */}
                <div className="flex lg:hidden gap-4">
                  {Data.technology.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      /*
                      CLICK HANDLER
                      */
                      onClick={() => handleButtonClick(index)}
                      className={`w-10 h-10 text-[18px] 
                        md:w-14
                        md:h-14
                        rounded-full 
                        md:text-[24px] font-bellefair font-normal
                        transition-colors
                        duration-200

                        ${
                          index === activeIndex
                            ? "bg-[#FFFFFF] text-[#0B0D17]"
                            : "border border-[#FFFFFF]/25 text-[#FFFFFF] bg-transparent"
                        }
                      `}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                {/* Write-up */}
                <div className="flex flex-col gap-4 items-center lg:gap-3 lg:items-start lg:text-start md:px-0 px-6 ">
                  <div className="flex flex-col md:gap-0 gap-1">
                    {" "}
                    <h4 className="lg:tracking-[3px] text-[#FFFFFF]/51 lg:text-[32px] font-bellefair font-normal uppercase text-[18px] md:text-[24px] ">
                      THE TERMINOLOGY…
                    </h4>
                    <h2
                      className="font-normal font-bellefair uppercase
                      lg:text-[56px] md:text-[40px] text-[24px]
                      text-white
                    "
                    >
                      {technology.name.toUpperCase()}
                    </h2>
                  </div>

                  <p className="text-[#D0D6F9] text-[15px] lg:text-[18px] md:text-[16px] font-barlow-semibold font-normal lg:max-w-122.75 md:max-w-lg leading-[180%]">
                    {technology.description}
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE/TOP SIDE */}
              <div className="flex flex-col items-center justify-center w-full lg:h-150  lg:max-w-152">
                {/* IMAGE */}
                <picture className="w-full">
                  <source
                    media="(min-width:1024px)"
                    srcSet={technologyImages[activeIndex].portrait}
                  />

                  <img
                    src={technologyImages[activeIndex].landscape}
                    alt={technology.name}
                    className="lg:w-152 "
                  />
                </picture>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Technology;
