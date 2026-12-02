import React, { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "motion/react";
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

const TOP_ZONE = 12; // px from the top that counts as "docked"
const HIDE_AFTER = 500; // only hide on scroll down after this many px
const SCROLL_DEADZONE = 6; // ignore tiny scroll jitters
const FLOAT_GAP = 8; // how far the navbar floats below the top edge

const CV_URL =
  "https://drive.google.com/file/d/1YVYxoqM-QVyon3WwKbDjougLbVNGMwqT/view?usp=sharing";

const NavBar = () => {
  const menuRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [show, setShow] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false); // false = docked at the top

  /* ---- close dropdown when clicking outside / pressing Escape ---- */
  useEffect(() => {
    if (!show) return;
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShow(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setShow(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [show]);

  /* ---- scroll: shadow/float state + hide on down, reveal on up ---- */
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      setScrolled(y > TOP_ZONE);

      if (y <= TOP_ZONE) {
        // back at the top: always visible, will snap to the docked position
        setIsVisible(true);
        lastY = y;
      } else if (delta > SCROLL_DEADZONE && y > HIDE_AFTER) {
        setIsVisible(false);
        setShow(false); // close any open dropdown when hiding
        lastY = y;
      } else if (delta < -SCROLL_DEADZONE) {
        setIsVisible(true);
        lastY = y;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update(); // set correct state on first render (e.g. page reload mid-page)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = () => setShow((s) => !s);

  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    setShow(false);
    // close the desktop "More" dropdown if the link was inside it
    e.currentTarget.closest("details")?.removeAttribute("open");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /* hidden -> slides away | floating -> small gap | docked -> flush (y = 0) */
  const y = !isVisible ? "-140%" : scrolled ? FLOAT_GAP : 0;

  return (
    <Motion.header
      initial={false}
      animate={{ y }}
      // spring with a little bounce = the "magnet snap" when docking at the top
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 520, damping: 22, mass: 0.8 }
      }
      className={`fixed top-0 inset-x-0 z-50 border transition-[margin,border-radius,box-shadow,background-color,border-color] duration-300 ${
        scrolled
          ? "mx-2 md:mx-4 rounded-2xl border-base-300 bg-base-100/80 backdrop-blur-lg shadow-lg"
          : "mx-0 rounded-b-2xl border-transparent bg-base-100 shadow-none"
      }`}
    >
      <div
        ref={menuRef}
        className="w-10/12 mx-auto flex justify-between items-center relative py-3"
      >
        {/* mobile menu button + logo */}
        <div className="flex gap-2 items-center">
          <button
            onClick={toggleMenu}
            className="md:hidden btn btn-ghost px-0"
            aria-label="Toggle menu"
            aria-expanded={show}
          >
            <RiMenu2Line size={25} />
          </button>
          <a
            href="#banner"
            onClick={(e) => handleSmoothScroll(e, "banner")}
            className="cursor-pointer"
            aria-label="Go to home"
          >
            <img src={logo} alt="PHA logo" className="w-12" />
          </a>
        </div>

        {/* desktop navigation */}
        <nav className="navbar-center hidden lg:flex" aria-label="Main">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a
                href="#banner"
                onClick={(e) => handleSmoothScroll(e, "banner")}
              >
                <FaHome /> Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleSmoothScroll(e, "about")}>
                <RiContactsFill /> About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={(e) => handleSmoothScroll(e, "skills")}
              >
                <FaUserGear /> Skills
              </a>
            </li>
            <li>
              <details>
                <summary>
                  <CgMoreVerticalO /> More
                </summary>
                <ul className="text-primary">
                  <li>
                    <a href={CV_URL} target="_blank" rel="noopener noreferrer">
                      <IoMdDownload /> Download CV
                    </a>
                  </li>
                  <li>
                    <a
                      href="#educations"
                      onClick={(e) => handleSmoothScroll(e, "educations")}
                    >
                      <MdOutlineMenuBook /> Educations
                    </a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, "projects")}
              >
                <GrProjects /> Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "contact")}
              >
                <RiContactsBook3Fill /> Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* theme toggle + desktop menu button + MenuCard */}
        <div className="flex gap-5 items-center">
          <DarkToggleButton />
          <button
            onClick={toggleMenu}
            className="hidden md:block btn btn-ghost px-0"
            aria-label="Toggle menu"
            aria-expanded={show}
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
    </Motion.header>
  );
};

export default NavBar;
