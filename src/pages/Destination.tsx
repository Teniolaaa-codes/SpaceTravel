import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Data from "../data.json";

// CHANGED: import images directly so Vite can resolve them correctly
import moon from "../assets/destination/image-moon.png";
import mars from "../assets/destination/image-mars.png";
import europa from "../assets/destination/image-europa.png";
import titan from "../assets/destination/image-titan.png";

// CHANGED: import background images too instead of using Tailwind arbitrary URLs
import bgMobile from "../assets/destination/background-destination-mobile.jpg";
import bgTablet from "../assets/destination/background-destination-tablet.jpg";
import bgDesktop from "../assets/destination/background-destination-desktop.jpg";

const Destination: React.FC = () => {
  // Track selected destination
  const [{ selected, direction }, setSelected] = useState({
    selected: 0,
    direction: 0,
  });

  // Get current destination
  const destination = Data.destinations[selected];

  // ✅ CHANGED: map JSON destinations to imported image files
  const destinationImages = [moon, mars, europa, titan];

  /*
    ✅ UPDATED ANIMATION

    Using "100vw" makes the slide
    fully enter/exit from screen edges
  */
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100vw" : "-100vw",
      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),
    center: {
      x: 0,
      opacity: 1,
      position: "relative" as const,
      width: "100%",
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100vw" : "100vw",
      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    }),
  };

  // ✅ CHANGED: use inline backgroundImage so Vite resolves the assets properly
  const backgroundStyle = {
    backgroundImage: `url(${bgMobile})`,
  };

  return (
    <div
      className="relative
        min-h-dvh
        bg-cover
        bg-center
        bg-no-repeat
        md:bg-[url('')] 
        lg:bg-[url('')]
      "
      style={backgroundStyle}
    >
      {/* ✅ CHANGED: responsive background images handled with extra layers using inline style below */}
      <div
        className="relative min-h-dvh bg-cover bg-center bg-no-repeat md:block lg:block"
        style={{
          backgroundImage: `url(${bgMobile})`,
        }}
      >
        <div
          className="hidden md:block lg:hidden absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: `url(${bgTablet})` }}
        />
        <div
          className="hidden lg:block absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: `url(${bgDesktop})` }}
        />

        <div className="relative w-93.75 md:w-3xl lg:w-360 flex flex-col gap-2 lg:px-45 lg:py-30 md:p-10 py-20 px-6 items-center">
          <div className="flex flex-col gap-6 md:items-start lg:my-20 md:mt-35 md:mb-20 mb-10 mt-5 md:text-start md:justify-start w-full items-center">
            <h3 className="flex flex-row lg:gap-6 gap-6 md:gap-3.5 font-barlow lg:text-[28px] md:text-[20px] tracking-[15%] lg:tracking-[4.72px] text-[#FFFFFF]/25 text-[16px] font-bold items-start ">
              01
              <span className="lg:tracking-[4px] tracking-[15%] lg:font-normal text-[#FFFFFF] uppercase md:font-light font-extralight ">
                Pick Your Destination
              </span>
            </h3>
          </div>

          <div className="relative w-full overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={selected}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 90, damping: 22 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-10"
              >
                <img
                  src={destinationImages[selected]}
                  alt={destination.name}
                  className="w-52 md:w-80 lg:w-112.5 planets-animation"
                />

                <div className="max-w-lg text-center lg:text-start">
                  {/* Buttons */}
                  <div className="flex gap-8 justify-center lg:justify-start mb-4 mt-6 lg:mt-0">
                    {Data.destinations.map((item, index) => (
                      <button
                        key={item.name}
                        onClick={() => {
                          setSelected({
                            selected: index,
                            direction: index > selected ? 1 : -1,
                          });
                        }}
                        className={`
                            pb-3 font-normal font-barlow md:text-[16px] tracking-[2px] text-[14px]
                            ${
                              selected === index
                                ? "border-b-3 border-[#FFFFFF] text-[#FFFFFF]"
                                : "text-[#D0D6F9]"
                            }
                          `}
                      >
                        {item.name.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  {/* Name */}
                  <h1 className="mb-2 text-[#FFFFFF] lg:text-[96px] md:text-[80px] text-[56px] font-normal font-bellefair uppercase">
                    {destination.name.toUpperCase()}
                  </h1>

                  {/* Description */}
                  <p className="text-[#D0D6F9] font-barlow-semibold md:text-[16px] text-[15px] lg:text-[18px] lg:w-111.25 font-normal leading-[180%] mb-8 ">
                    {destination.description}
                  </p>

                  {/* Stats */}
                  <div className="border-t border-[#FFFFFF]/25 pt-8 flex flex-col md:flex-row lg:gap-21 md:gap-31 gap-6 items-center justify-center lg:justify-start">
                    <div className="flex flex-col gap-3 md:items-start items-center">
                      <p className="font-barlow text-[14px] tracking-[2px] text-[#D0D6F9] font-normal">
                        AVG. DISTANCE
                      </p>
                      <h2 className="text-[28px] text-[#FFFFFF] font-bellefair uppercase">
                        {destination.distance}
                      </h2>
                    </div>

                    <div className="flex flex-col gap-3 md:items-start items-center">
                      <p className="font-barlow text-[14px] tracking-[2px] text-[#D0D6F9] font-normal">
                        EST. TRAVEL TIME
                      </p>
                      <h2 className="text-[28px] text-[#FFFFFF] font-bellefair uppercase">
                        {destination.travel}
                      </h2>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destination;
