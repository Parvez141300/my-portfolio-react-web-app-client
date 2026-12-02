import React, { useEffect, useRef, useState } from "react";
import logo from "../../assets/logo/PHA Logo Design.png";
import {
  RiContactsBook3Fill,
  RiContactsFill,
  RiMenu2Line,
  RiMenu3Fill,
} from "react-icons/ri";
import DarkToggleButton from "./shared/DarkToggleButton";
import MenuCard from "../MenuCard/MenuCard";
import { FaHome } from "react-icons/fa";
import { FaUserGear } from "react-icons/fa6";
import { MdOutlineMenuBook } from "react-icons/md";
import { GrProjects } from "react-icons/gr";
import { IoMdDownload } from "react-icons/io";
import { CgMoreVerticalO } from "react-icons/cg";

const NavBar = () => {
  const menuRef = useRef(null);
  const [show, setShow] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  /* ---- close dropdown when clicking outside the whole navbar ---- */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShow(false);
      }
    };
    if (show) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [show]);

  /* ---- hide on scroll down, reveal on scroll up ---- */
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScrollHideShow = () => {
      const currentScrollY = window.scrollY;

      const scrollDown = currentScrollY > lastScrollY;
      const scrollUp = currentScrollY < lastScrollY;

      if (scrollDown && currentScrollY > 500) {
        setIsVisible(false);
        setShow(false); // also close any open dropdown when hiding
      } else if (scrollUp) {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScrollHideShow, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollHideShow);
  }, []);

  const toggleMenu = () => setShow((s) => !s);

  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    setShow(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-base-100 backdrop-blur-md rounded-b-2xl shadow-sm transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div
        ref={menuRef}
        className="w-10/12 mx-auto flex justify-between items-center relative py-3 "
      >
        {/* mobile menu button + logo */}
        <div className="flex gap-2 items-center">
          <button
            onClick={toggleMenu}
            className="md:hidden btn btn-ghost px-0"
            aria-label="Toggle menu"
          >
            <RiMenu2Line size={25} />
          </button>
          <a
            onClick={(e) => handleSmoothScroll(e, "banner")}
            className="cursor-pointer"
          >
            <img src={logo} alt="PHA logo" className="w-12" />
          </a>
        </div>

        {/* desktop navigation */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a onClick={(e) => handleSmoothScroll(e, "banner")}>
                <FaHome /> Home
              </a>
            </li>
            <li>
              <a onClick={(e) => handleSmoothScroll(e, "about")}>
                <RiContactsFill /> About
              </a>
            </li>
            <li>
              <a onClick={(e) => handleSmoothScroll(e, "skills")}>
                <FaUserGear /> Skills
              </a>
            </li>
            <li>
              <details>
                <summary>
                  <CgMoreVerticalO /> More
                </summary>
                <ul className="text-accent">
                  <li>
                    <a
                      href="https://drive.google.com/file/d/1YVYxoqM-QVyon3WwKbDjougLbVNGMwqT/view?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <IoMdDownload /> Download CV
                    </a>
                  </li>
                  <li>
                    <a onClick={(e) => handleSmoothScroll(e, "educations")}>
                      <MdOutlineMenuBook /> Educations
                    </a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a onClick={(e) => handleSmoothScroll(e, "projects")}>
                <GrProjects /> Projects
              </a>
            </li>
            <li>
              <a onClick={(e) => handleSmoothScroll(e, "contact")}>
                <RiContactsBook3Fill /> Contact
              </a>
            </li>
          </ul>
        </div>

        {/* theme toggle + desktop menu button + MenuCard */}
        <div className="flex gap-5 items-center">
          <DarkToggleButton />
          <button
            onClick={toggleMenu}
            className="hidden md:block btn btn-ghost px-0"
            aria-label="Toggle menu"
          >
            <RiMenu3Fill size={25} />
          </button>
          <MenuCard
            className="-left-8 md:left-auto md:right-0 top-full mt-2 w-80"
            onLinkClick={handleSmoothScroll}
            isOpen={show}
            setShow={setShow}
          />
        </div>
      </div>
    </header>
  );
};

export default NavBar;
