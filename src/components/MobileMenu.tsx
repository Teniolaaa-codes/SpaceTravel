// Import NavLink for navigation links
import { NavLink } from "react-router-dom";
import closeMenu from "../assets/shared/icon-close.svg";

// Props type for MobileMenu
interface Props {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

// MobileMenu component
const MobileMenu = ({ setOpen }: Props) => {
  return (
    // Mobile menu container that stays open when clicking inside
    <div
      className="fixed top-0 right-0 h-screen w-63.5 bg-white/8 pl-8 pt-8 md:hidden backdrop-blur-lg flex flex-col gap-15 "
      onClick={(event) => event.stopPropagation()}
    >
      {/* Prevent inner clicks from closing the overlay */}
      {/* Close button */}
      <div className="flex px-6 justify-end">
        <button onClick={() => setOpen(false)}>
          <img src={closeMenu} alt="close" className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation links */}
      <div className="flex flex-col gap-8 items-start">
        {/* Close the dropdown when a mobile navigation item is clicked */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block cursor-pointer border-r-[3px] w-full text-white ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <div className="flex gap-3 items-center">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-[2px]">
              00
            </h4>
            <p className="text-4 text-[#FFFFFF] font-light uppercase font-barlow tracking-[2px]">
              Home
            </p>
          </div>{" "}
        </NavLink>

        <NavLink
          to="/destination"
          className={({ isActive }) =>
            `block cursor-pointer border-r-[3px] w-full text-white ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <div className="flex gap-3 items-center">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-[2px]">
              01
            </h4>
            <p className="text-4 text-[#FFFFFF] font-light uppercase font-barlow tracking-[2px]">
              Destination
            </p>
          </div>
        </NavLink>

        <NavLink
          to="/crew"
          className={({ isActive }) =>
            `block cursor-pointer border-r-[3px] w-full text-white ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <div className="flex gap-3 items-center">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-[2px]">
              02
            </h4>
            <p className="text-4 text-[#FFFFFF] font-light uppercase font-barlow tracking-[2px]">
              Crew
            </p>
          </div>
        </NavLink>

        <NavLink
          to="/technology"
          className={({ isActive }) =>
            `block cursor-pointer border-r-[3px]  w-full text-white ${
              isActive
                ? "border-white"
                : "border-transparent hover:border-gray-400"
            }`
          }
          onClick={() => setOpen(false)}
        >
          <div className="flex gap-3 items-center">
            <h4 className="text-4 text-[#FFFFFF] font-bold font-barlow tracking-[2px]">
              03
            </h4>
            <p className="text-4 text-[#FFFFFF] font-light uppercase font-barlow tracking-[2px]">
              Technology
            </p>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default MobileMenu;
