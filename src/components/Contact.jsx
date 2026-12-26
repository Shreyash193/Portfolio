
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  CodeXml,
  BriefcaseBusiness,
  MapPin,
  Phone,
  Send,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const phoneNumber = "+91XXXXXXXXXX"; // Replace with your contact number

  const contactDetails = [
    {
      icon: Mail,
      title: "Email",
      value: "shreyashgore193@gmail.com",
      link: "mailto:shreyashgore193@gmail.com",
    },
    {
      icon: Phone,
      title: "Contact",
      value: 9503061362,
      link: `tel:${phoneNumber}`,
    },
    {
      icon: BriefcaseBusiness,
      title: "LinkedIn",
      value: "shreyash2181a6224",
      link: "https://www.linkedin.com/in/shreyash-narayan-gore-2181a6224/",
    },
    {
      icon: CodeXml,
      title: "GitHub",
      value: "github.com/Shreyash193",
      link: "https://github.com/Shreyash193",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Mumbai, India",
      link: null,
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:shreyashgore193@gmail.com?subject=${subject}&body=${body}`;
  };

  const currentYear = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="bg-[#09090b] px-6 py-24 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Let's Work <span className="text-violet-400">Together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-zinc-400">
            Have a project in mind or want to discuss an opportunity?
            Feel free to reach out. I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">

          {/* Send Message Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#111115] p-6 md:p-8"
          >
            <h3 className="mb-2 text-2xl font-semibold">
              Send me a message
            </h3>

            <p className="mb-7 text-sm text-zinc-400">
              Fill out the form below and I'll get back to you.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col gap-5"
            >
              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-400"
                />
              </div>

              <div className="flex flex-1 flex-col">
                <label className="mb-2 block text-sm text-zinc-300">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                  className="min-h-32 w-full flex-1 resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-400"
                />
              </div>

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-500 font-semibold text-white transition hover:bg-violet-600"
              >
                Send Message
                <Send size={17} />
              </button>
            </form>
          </motion.div>

          {/* Five Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid h-full grid-rows-5 gap-4"
          >
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              const cardContent = (
                <div className="flex h-full min-h-24 items-center gap-5 rounded-2xl border border-white/10 bg-[#111115] p-5 transition duration-300 hover:border-violet-400/50 hover:bg-[#17171d]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="mb-1 text-sm font-medium text-zinc-400">
                      {item.title}
                    </h4>

                    <p className="break-words text-sm font-semibold text-white sm:text-base">
                      {item.value}
                    </p>
                  </div>

                  {item.link && (
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-zinc-500 transition group-hover:text-violet-400"
                    />
                  )}
                </div>
              );

              return (
                <div key={index} className="h-full">
                  {item.link ? (
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group block h-full"
                    >
                      {cardContent}
                    </a>
                  ) : (
                    cardContent
                  )}
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

            <a
              href="#home"
              className="text-2xl font-bold text-white"
            >
              Shreyash<span className="text-violet-400">.</span>
            </a>

            <p className="text-center text-sm text-zinc-500">
              © {currentYear} Shreyash Gore. All rights reserved.
            </p>

            <div className="flex items-center gap-5">
              <a
                href="https://github.com/Shreyash193"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition hover:text-violet-400"
                aria-label="GitHub"
              >
                <CodeXml size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/shreyash-narayan-gore-2181a6224/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition hover:text-violet-400"
                aria-label="LinkedIn"
              >
                <BriefcaseBusiness size={20} />
              </a>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-zinc-600">
            Designed & Built with React, Tailwind CSS and Framer Motion.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;

