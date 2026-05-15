import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Data from "../data.json";

import douglas from "../assets/crew/image-douglas-hurley.png";
import mark from "../assets/crew/image-mark-shuttleworth.png";
import victor from "../assets/crew/image-victor-glover.png";
import anousheh from "../assets/crew/image-anousheh-ansari.png";

const crewImages = [douglas, mark, victor, anousheh];

const Crew: React.FC = () => {
  // ✅ CHANGED: explicit tuple typing
  const [[activeIndex, direction], setActiveIndex] = useState<[number, number]>(
    [0, 0],
  );

  const activeCrew = Data.crew[activeIndex];

  const handleDotClick = (index: number) => {
    setActiveIndex([index, index > activeIndex ? 1 : -1]);
  };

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

  return (
    <div
      className="
        relative
        min-h-dvh
        bg-cover
        bg-center
        bg-no-repeat
        bg-[url('/src/assets/crew/background-crew-mobile.jpg')]
        md:bg-[url('/src/assets/crew/background-crew-tablet.jpg')]
        lg:bg-[url('/src/assets/crew/background-crew-desktop.jpg')]
      "
    >
      <div className="relative w-93.75 md:w-3xl lg:w-360 flex flex-col gap-2 lg:px-40 lg:py-30 md:px-10 md:pt-10 md:pb-0 pt-20 px-6 items-center">
        <div className="flex flex-col gap-6 md:items-start lg:my-20 md:mt-35 md:mb-10 mb-10 mt-5 md:text-start md:justify-start w-full items-center">
          <h3 className="flex flex-row lg:gap-6 gap-6 md:gap-3.5 font-barlow lg:text-[28px] md:text-[20px] tracking-[15%] lg:tracking-[4.72px] text-[#FFFFFF]/25 text-[16px] font-bold items-start ">
            02
            <span className="lg:tracking-[4px] tracking-[15%] lg:font-normal text-[#FFFFFF] uppercase md:font-light font-extralight ">
              Meet Your Crew
            </span>
          </h3>
        </div>{" "}
        <div className="relative w-full overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: {
                  type: "spring",
                  stiffness: 70,
                  damping: 18,
                },
                opacity: {
                  duration: 0.35,
                },
              }}
              className="lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-17.5 lg:justify-start "
            >
              <div className="lg:hidden flex flex-col items-center gap-8 text-center ">
                <div className="flex flex-col gap-10 items-center md:w-lg  ">
                  <div className="flex flex-col gap-6 items-center ">
                    {" "}
                    <div className="flex flex-col items-center gap-1 ">
                      <h2 className="md:text-[24px] text-[18px] text-[#FFFFFF]/50 font-normal font-bellefair ">
                        {activeCrew.role.toUpperCase()}
                      </h2>
                      <h1 className="md:text-[40px] text-[24px] text-[#FFFFFF] font-bellefair font-normal ">
                        {activeCrew.name.toUpperCase()}
                      </h1>
                    </div>
                    <p className="md:text-[16px] text-[15px] font-barlow-semibold font-normal leading-[180%] text-[#D0D6F9] md:mb-0 mb-10 ">
                      {activeCrew.bio}
                    </p>
                  </div>
                  {/* Dots Navigation */}
                  <div className="flex justify-center gap-2">
                    {Data.crew.map((_, dotIndex) => (
                      <button
                        key={dotIndex}
                        type="button"
                        aria-label={`View ${Data.crew[dotIndex].name}`}
                        onClick={() => handleDotClick(dotIndex)}
                        className={`
                        w-2.5
                        h-2.5
                        rounded-full
                        transition-colors
                        duration-200
                        ${dotIndex === activeIndex ? "bg-white" : "bg-white/30"}
                      `}
                      />
                    ))}
                  </div>
                </div>

                <img
                  src={crewImages[activeIndex]}
                  alt={activeCrew.name}
                  className="w-full md:h-115.75 h-87.5 object-contain "
                />
              </div>

              <div className="hidden w-full lg:flex flex-col gap-10 items-start text-start ">
                <div className="h-157.75 flex flex-col gap-6 justify-center ">
                  <div className="flex flex-col gap-4 max-w-134.75">
                    {" "}
                    <h4 className="text-[32px] text-[#FFFFFF]/51 font-bellefair font-normal">
                      {activeCrew.role.toUpperCase()}
                    </h4>
                    <h2 className="text-[56px] font-bellefair font-normal text-[#FFFFFF] w-134.75 leading-[110%]">
                      {activeCrew.name.toUpperCase()}
                    </h2>
                  </div>

                  <p className="text-[#D0D6F9] text-[18px] font-barlow-semibold leading-[180%] ">
                    {activeCrew.bio}
                  </p>
                </div>
                {/* Dot Navigation */}
                <div className="w-full flex gap-10 pb-12">
                  {Data.crew.map((_, dotIndex) => (
                    <button
                      key={dotIndex}
                      type="button"
                      aria-label={`View ${Data.crew[dotIndex].name}`}
                      onClick={() => handleDotClick(dotIndex)}
                      className={`
                          w-4
                          h-4
                          rounded-full
                          transition-colors
                          duration-200
                          ${dotIndex === activeIndex ? "bg-white" : "bg-white/30"}
                        `}
                    />
                  ))}
                </div>
              </div>

              <div className="hidden lg:flex justify-end">
                <img
                  src={crewImages[activeIndex]}
                  alt={activeCrew.name}
                  className="w-auto object-fill"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Crew;
