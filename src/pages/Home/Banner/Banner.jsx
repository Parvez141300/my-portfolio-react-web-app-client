import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion as Motion } from "motion/react";
import { Fade } from "react-awesome-reveal";
import { IoMdDownload } from "react-icons/io";
import bannerRingImage from "../../../assets/banner-images/banner html, css, js, mongodb, express, react, node logo design.png";
import bannerFormalImage from "../../../assets/banner-images/my coat formal suit 1.png";
import SocialMediaIcons from "../../../components/SocialMediaIcons/SocialMediaIcons";

const RESUME_URL =
  "https://drive.google.com/file/d/1lNPuIHWjlT4pyw17ShbEjRAmxUhJXUfM/view?usp=sharing";

const roles = [
  "a Frontend Developer",
  "a React & Next.js Developer",
  "a Full-Stack Web App Builder",
  "a TypeScript Developer",
];

// The glow strength comes from a CSS variable (--glow) that is set inside the
// daisyUI theme blocks: light => 0, night => 1. This works no matter how the
// theme is switched (data-theme, toggle, system preference).
const glow = (color, amount) =>
  `color-mix(in oklab, var(${color}) calc(var(--glow, 0) * ${amount}%), transparent)`;

// neon outline that follows the shape of the ring image
const ringStyle = {
  filter: `drop-shadow(0 0 6px ${glow("--color-primary", 100)}) drop-shadow(0 0 22px ${glow("--color-secondary", 100)})`,
};

// soft halo behind the ring
const haloStyle = { backgroundColor: glow("--color-primary", 30) };

const Banner = () => {
  return (
    <div
      id="banner"
      className="w-10/12 mx-auto flex flex-col gap-10 lg:gap-6 lg:flex-row lg:justify-center lg:items-center min-h-[calc(100vh-73px)]"
    >
      {/* left: text content */}
      <div className="flex-1 space-y-3 md:space-y-5">
        <Fade cascade damping={0.15} duration={1000} triggerOnce>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Hi, I’m
            <br />
            <span className="bg-linear-to-l from-primary to-secondary bg-clip-text text-transparent">
              Parvez Hossain Alif
            </span>
            <br />
            <Typewriter
              words={roles}
              loop
              cursor
              typeSpeed={70}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </h1>

          <p className="max-w-xl">
            I’m a Frontend Developer with a strong MERN stack background, now
            building full-stack apps with Next.js, TypeScript, Prisma and
            PostgreSQL. I create responsive, user-friendly web applications and
            keep my code clean and easy to understand.
          </p>

          <Motion.a
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="btn btn-outline btn-secondary rounded-lg"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoMdDownload size={25} />
            Resume
          </Motion.a>

          <SocialMediaIcons />
        </Fade>
      </div>

      {/* right: image content */}
      <Fade direction="right" duration={1200} triggerOnce className="flex-1">
        <div className="relative">
          {/* dark-mode halo (static, does not rotate) */}
          <div
            aria-hidden="true"
            style={haloStyle}
            className="w-4/6 md:w-5/6 aspect-square rounded-full absolute -z-20 transform translate-x-16 md:translate-x-12 blur-3xl animate-pulse"
          />

          {/* rotating ring with dark-mode neon glow */}
          <Motion.img
            animate={{ rotate: 360 }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity }}
            style={ringStyle}
            className="w-4/6 md:w-5/6 absolute -z-10 transform translate-x-16 md:translate-x-12"
            src={bannerRingImage}
            alt=""
            aria-hidden="true"
          />

          <img
            className="w-5/6 flex m-auto"
            src={bannerFormalImage}
            alt="Parvez Hossain Alif in a formal suit"
          />
        </div>
      </Fade>
    </div>
  );
};

export default Banner;
