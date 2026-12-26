
import { motion } from "framer-motion";
import {
  CodeXml,
  BriefcaseBusiness,
  ArrowUpRight,
  Download,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center overflow-hidden px-6 py-20"
    >

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full border border-purple-400/10">

        <div className="absolute inset-16 rounded-full bg-purple-500/10 blur-3xl" />

      </div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-3xl"
      >

        {/* Availability */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-zinc-300">

          <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />

          Open to new opportunities

        </div>

        <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-accent">
          HELLO, I'M
        </p>

        <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-8xl">
          Shreyash <span className="text-accent">Gore.</span>
        </h1>

        <h2 className="mt-5 text-2xl font-medium text-zinc-300 sm:text-3xl">
          Software Engineer
        </h2>

        <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400">
          I build scalable backend systems and modern web
          applications. Passionate about solving complex
          problems, designing efficient APIs, and building
          reliable software.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-wrap gap-4">

          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-all hover:-translate-y-1 hover:bg-purple-300"
          >
            View Projects
            <ArrowUpRight size={18} />
          </a>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"
          >
            Download Resume
            <Download size={17} />
          </a>

        </div>

        {/* Social Links */}
        <div className="mt-10 flex items-center gap-6">

          <a
            href="https://github.com/Shreyash193"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition-colors hover:text-accent"
          >
            <CodeXml size={23} />
          </a>

          <a
            href="https://www.linkedin.com/in/shreyash-narayan-gore-2181a6224/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition-colors hover:text-accent"
          >
            <BriefcaseBusiness size={23} />
          </a>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;

