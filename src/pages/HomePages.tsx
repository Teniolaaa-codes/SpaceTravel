import React from "react";
import { Link } from "react-router-dom";

const HomePages: React.FC = () => {
  return (
    <div
      className="
    relative
    min-h-dvh
    bg-cover
    bg-center
    bg-no-repeat
    bg-[url('/src/assets/home/background-home-mobile.jpg')]
    md:bg-[url('/src/assets/home/background-home-tablet.jpg')]
    lg:bg-[url('/src/assets/home/background-home-desktop.jpg')]"
    >
      <div className="z-100 lg:py-32 lg:px-32 p-24 md:px-10 md:py-32 w-full flex gap-2 items-center justify-center lg:justify-start ">
        <div className="flex gap-12 lg:items-end lg:mt-90 lg:justify-end items-center md:mt-20 md:ml-8">
          <div className="flex lg:flex-row flex-col items-center lg:justify-between justify-center gap-12">
            <div className="md:w-135 w-81.75 flex flex-col gap-6 lg:items-start lg:text-start items-center justify-center text-center">
              <h3 className="md:text-[28px] text-[16px] text-[#D0D6F9] font-barlow uppercase tracking-[15%] md:tracking-[4px] w-full font-normal ">
                So, You want to travel to
              </h3>
              <h1 className="md:text-[144px] text-[80px] font-bellefair text-[#FFFFFF] font-normal uppercase w-full">
                Space
              </h1>
              <p className="leading-[180%] lg:text-[18px] md:w-lg lg:w-135 text-[15px] md:text-[16px] text-[#D0D6F9] font-normal font-barlow-semibold w-81.75">
                Let's face it; if you want to go to space, you might as well
                genuinely go to outer space and not hover kind of on the edge of
                it. Well sit back, and relax because we'll give you a truly out
                of this world experience!
              </p>
            </div>

            <div className="md:w-135 flex lg:items-end lg:justify-end justify-center items-center">
              <Link to="/destination">
                <button
                 className="md:w-68 md:h-68 w-36 h-36 bg-[#FFFFFF] rounded-full text-center cursor-pointer transition-all duration-300 lg:hover:ring-70 md:hover:ring-50 hover:ring-35 hover:ring-white/40 ">
                  <p className="uppercase font-bellefair text-[18px] md:text-[32px] font-normal text-[#0B0D17] ">
                    Explore
                  </p>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePages;
