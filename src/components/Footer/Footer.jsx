import React from "react";
import { FaArrowCircleUp, FaBusinessTime, FaHome } from "react-icons/fa";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import logo from "../../assets/logo/PHA Logo Design.png";
import SocialMediaIcons from "../SocialMediaIcons/SocialMediaIcons";
import { TbAddressBook } from "react-icons/tb";
import { RiContactsBook3Fill, RiContactsFill } from "react-icons/ri";
import { FaUserGear } from "react-icons/fa6";
import { MdOutlineMenuBook } from "react-icons/md";
import { GrProjects } from "react-icons/gr";
import { IoMdDownload } from "react-icons/io";
import { Fade, Slide } from "react-awesome-reveal";

const Footer = () => {
  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const quickLinks = [
    { id: "banner", label: "Home", icon: <FaHome /> },
    { id: "about", label: "About", icon: <RiContactsFill /> },
    { id: "skills", label: "Skills", icon: <FaUserGear /> },
    { id: "educations", label: "Educations", icon: <MdOutlineMenuBook /> },
    { id: "projects", label: "Projects", icon: <GrProjects /> },
    { id: "contact", label: "Contact", icon: <RiContactsBook3Fill /> },
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="max-w-10/12 mx-auto space-y-6 pb-6">
      {/* Main Footer Card */}
      <Slide direction="up" duration={1000} triggerOnce>
        <section className="bg-base-100 border border-base-300 rounded-xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo, description, socials */}
          <div className="space-y-4">
            <img className="w-12" src={logo} alt="PHA logo" />
            <p className="text-base-content/80">
              Passionate Frontend and MERN-stack developer creating innovative
              web solutions. Specialized in modern technologies and responsive
              design.
            </p>
            <SocialMediaIcons />
          </div>

          {/* Quick Links */}
          <nav className="space-y-4" aria-label="Quick links">
            <p className="font-bold">Quick Links</p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleSmoothScroll(e, link.id)}
                    className="cursor-pointer flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors"
                  >
                    <span aria-hidden="true">{link.icon}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Other Links + Address */}
          <div className="space-y-4">
            <div className="space-y-3">
              <p className="font-bold">Other Links</p>
              <ul>
                <li>
                  <a
                    className="flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors"
                    href="https://parvez-hossain-alif.netlify.app/assets/cv/parvez%20cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoMdDownload aria-hidden="true" />
                    Download CV
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-bold">Address</p>
              <p className="flex items-center gap-2 text-base-content/80">
                <TbAddressBook size={20} aria-hidden="true" />
                Tongi, Gazipur, Dhaka
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <p className="font-bold">Contact Info</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+8801743063201"
                  className="flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors"
                >
                  <HiOutlineDevicePhoneMobile size={20} aria-hidden="true" />
                  +880 1743063201
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801872243808"
                  className="flex items-center gap-2 text-base-content/80 hover:text-primary transition-colors"
                >
                  <HiOutlineDevicePhoneMobile size={20} aria-hidden="true" />
                  +880 1872243808
                </a>
              </li>
              <li className="flex items-center gap-2 text-base-content/80">
                <FaBusinessTime size={20} aria-hidden="true" />
                Available for work
              </li>
            </ul>
          </div>
        </section>
      </Slide>

      {/* Bottom Bar */}
      <div className="border-t border-base-300 pt-6">
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4">
          <p className="text-center text-base-content/70 text-sm">
            © {year} Developed by Parvez Hossain Alif
          </p>
          <Fade>
            <button
              type="button"
              onClick={(e) => handleSmoothScroll(e, "banner")}
              aria-label="Scroll to top"
              className="btn btn-primary rounded-lg"
            >
              <FaArrowCircleUp size={20} />
            </button>
          </Fade>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
