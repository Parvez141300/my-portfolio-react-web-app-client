import React, { useRef, useState } from "react";
import contactImage from "../../../assets/contact-image/contact.png";
import { RiContactsBook3Fill } from "react-icons/ri";
import { FaPhoneVolume } from "react-icons/fa";
import { MdMarkEmailRead } from "react-icons/md";
import { Slide } from "react-awesome-reveal";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

// 🔐 Move these to environment variables before deployment
const EMAILJS_SERVICE_ID = "service_9ryzell";
const EMAILJS_TEMPLATE_ID = "template_gngjfx6";
const EMAILJS_PUBLIC_KEY = "uTZJMvPF0yj6RtX2m";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);

    try {
      const fd = new FormData(form.current);
      const data = {};
      for (const [key, value] of fd.entries()) {
        data[key] = typeof value === "string" ? value.trim() : value;
      }
      data.time = new Date().toLocaleString();

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, data, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });

      Swal.fire({
        position: "center",
        icon: "success",
        title: "Message sent successfully!",
        showConfirmButton: false,
        timer: 1500,
      });
      form.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      Swal.fire({
        position: "center",
        icon: "error",
        title: error?.text || "Failed to send message. Please try again.",
        showConfirmButton: false,
        timer: 2000,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-10/12 mx-auto space-y-8 md:space-y-12 min-h-[calc(100vh-73px)]"
    >
      {/* Heading */}
      <div className="flex justify-center items-center gap-2">
        <span className="text-secondary">
          <RiContactsBook3Fill size={30} />
        </span>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-center flex items-center gap-2">
          Contact <span className="underline text-secondary">Me</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Card */}
        <Slide direction="left" duration={1500} triggerOnce>
          <div className="bg-base-100 border border-base-300 rounded-xl p-5 space-y-3 shadow-lg h-full">
            <div>
              <img
                className="rounded-2xl w-full"
                src={contactImage}
                alt="Portrait of Parvez Hossain Alif"
              />
            </div>
            <h3 className="text-xl font-bold">Parvez Hossain Alif</h3>
            <p className="text-base-content/70">Frontend Developer</p>
            <p className="text-base-content/80">
              I am available for freelance work. Connect with me via email,
              call, or by filling out the form.
            </p>
            <ul className="space-y-2">
              <li>
                <strong className="flex items-center gap-2">
                  <FaPhoneVolume className="text-primary" />
                  Phone:
                </strong>
                <a href="tel:+8801743063201" className="hover:underline">
                  +880 1743063201
                </a>
              </li>
              <li>
                <strong className="flex items-center gap-2">
                  <MdMarkEmailRead className="text-primary" />
                  Email:
                </strong>
                <a
                  href="mailto:parvez.alif.dev@gmail.com"
                  className="hover:underline break-all"
                >
                  parvez.alif.dev@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </Slide>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Slide direction="right" duration={1500} triggerOnce>
            <form
              ref={form}
              onSubmit={sendEmail}
              className="bg-base-100 border border-base-300 rounded-xl p-6 shadow-lg flex flex-col space-y-5 h-full"
            >
              <div className="flex flex-col md:flex-row gap-5">
                <div className="w-full">
                  <label
                    htmlFor="user_name"
                    className="block mb-1 text-sm font-medium"
                  >
                    Name
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    required
                    autoComplete="name"
                    className="input input-bordered bg-base-100 w-full focus:outline-none focus:border-primary"
                    placeholder="Enter Your Name"
                  />
                </div>

                <div className="w-full">
                  <label
                    htmlFor="user_phone"
                    className="block mb-1 text-sm font-medium"
                  >
                    Phone
                  </label>
                  <input
                    id="user_phone"
                    name="user_phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    pattern="[0-9+\-\s()]{7,20}"
                    title="Please enter a valid phone number"
                    className="input input-bordered bg-base-100 w-full focus:outline-none focus:border-primary"
                    placeholder="Enter Your Phone Number"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="user_email"
                  className="block mb-1 text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="user_email"
                  name="user_email"
                  type="email"
                  required
                  autoComplete="email"
                  className="input input-bordered bg-base-100 w-full focus:outline-none focus:border-primary"
                  placeholder="Enter Your Email"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block mb-1 text-sm font-medium"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  autoComplete="off"
                  className="input input-bordered bg-base-100 w-full focus:outline-none focus:border-primary"
                  placeholder="Enter Your Subject"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-1 text-sm font-medium"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="textarea textarea-bordered bg-base-100 w-full h-36 focus:outline-none focus:border-primary"
                  placeholder="Enter Your Message"
                ></textarea>
              </div>

              <div className="w-full">
                <button
                  type="submit"
                  disabled={isSending}
                  className="btn btn-primary rounded-xl w-full text-primary-content disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSending ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      SENDING...
                    </>
                  ) : (
                    <>SEND MESSAGE →</>
                  )}
                </button>
              </div>
            </form>
          </Slide>
        </div>
      </div>
    </section>
  );
};

export default Contact;
