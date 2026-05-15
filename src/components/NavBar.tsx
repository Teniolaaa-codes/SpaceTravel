import React, { useState } from "react";
import Logo from "../assets/shared/logo.svg";
import { NavLink, Link } from "react-router-dom";
import openMenu from "../assets/shared/icon-hamburger.svg";
import MobileMenu from "./MobileMenu";
// import closeMenu from "../assets/shared/icon-close.svg";

const NavBar: React.FC = () => {
  // State for mobile dropdown menu
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute z-80 bg-transparent lg:pt-10 lg:pb-0 flex items-center lg:w-360 md:w-3xl w-full py-6 justify-between mx-auto ">
      <div className="flex gap-16 lg:pl-16 justify-between items-center md:w-184 z-100 md:pl-10 w-47 pl-6 ">
        {" "}
        <Link to="/">
          <img src={Logo} alt="" className="w-10 h-10 md:w-12 md:h-12 " />
        </Link>{" "}
        <div className="h-1 bg-[#979797]/25 w-140 lg:block hidden cursor-none"></div>
      </div>

      {/* Mobile Hamburger Menu */}
      <button
        className="pr-6 block md:hidden "
        onClick={() => {
          setOpen(true);
        }}
      >
        <img src={openMenu} alt="" className="w-6 h-5.25" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden "
          onClick={() => {
            setOpen(false);
          }}
        >
          {/* Clicking outside closes dropdown */}
          <MobileMenu setOpen={setOpen} />
        </div>
      )}

      {/* Desktop/Tablet Menu Tab */}
      <div className="lg:w-184 h-24 gap-12 bg-[#FFFFFF]/5 px-16 backdrop-blur-md items-center justify-end -ml-8 md:w-160 hidden md:flex">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `border-b-3 pb-2 flex gap-2 h-24 items-center ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
        >
          <div className="flex gap-3 items-center">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-widest">
              00
            </h4>
            <p className="text-4 text-[#FFFFFF] font-normal uppercase font-barlow tracking-widest">
              Home
            </p>
          </div>
        </NavLink>

        <NavLink
          to="/destination"
          className={({ isActive }) =>
            `border-b-3 pb-2 flex gap-2 h-24 items-center ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
        >
          {" "}
          <div className="flex gap-3">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-widest">
              01
            </h4>
            <p className="text-4 text-[#FFFFFF] font-normal uppercase font-barlow tracking-widest">
              Destination
            </p>
          </div>
        </NavLink>

        <NavLink
          to="/crew"
          className={({ isActive }) =>
            `border-b-3 pb-2 flex gap-2 h-24 items-center ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
        >
          {" "}
          <div className="flex gap-3">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-widest">
              02
            </h4>
            <p className="text-4 text-[#FFFFFF] font-normal uppercase font-barlow tracking-widest">
              Crew
            </p>
          </div>
        </NavLink>

        <NavLink
          to="/technology"
          className={({ isActive }) =>
            `border-b-3 pb-2 flex gap-2 h-24 items-center ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
        >
          {" "}
          <div className="flex gap-3">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-widest">
              03
            </h4>
            <p className="text-4 text-[#FFFFFF] font-normal uppercase font-barlow tracking-widest">
              Technology
            </p>
          </div>
        </NavLink>
      </div>
    </nav>
  );
};

export default NavBar;
