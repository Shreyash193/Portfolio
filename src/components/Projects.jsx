
import { motion } from "framer-motion";
import {
  CodeXml,
  ExternalLink,
  ArrowUpRight,
  Code2,
  Globe,
} from "lucide-react";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "WhatsApp Clone",
      category: "Real-Time Chat Application",
      description:
        "Built a full-stack, WhatsApp-inspired messaging application with real-time communication. Includes user authentication, instant messaging, media uploads, and email/SMS verification.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "JWT",
        "Cloudinary",
        "Tailwind CSS",
      ],
      github: "https://github.com/Shreyash193/Wattsapp-Clone",
      liveDemo: "",
    },
    {
      number: "02",
      title: "AI Resume Analyzer",
      category: "AI-Powered Web Application",
      description:
        "Developed an AI-powered tool that analyzes PDF resumes against job descriptions. Uses Gemini AI to generate a match score, identify matched and missing skills, highlight keywords, and provide improvement suggestions.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "Gemini API",
        "PDF Text Extraction",
      ],
      github: "https://github.com/Shreyash193/resume-analyzer",
      liveDemo: "https://resume-analyzer-1-23ar.onrender.com",
      featured: true,
    },
    {
      number: "03",
      title: "DevTinder",
      category: "Developer Networking Platform",
      description:
        "Built a social networking platform for developers to create profiles, discover other developers, and manage connections. Implemented authentication, REST APIs, and a responsive user interface.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "AWS EC2",
      ],
      github: "https://github.com/Shreyash193/devtinder-web",
      liveDemo: "",
    },
    {
      number: "04",
      title: "Food Villa",
      category: "Food Ordering Application",
      description:
        "Developed a Swiggy-inspired food ordering interface where users can explore restaurants and menus, add food items to their cart, and proceed through the checkout experience. Used Redux for application state management.",
      technologies: [
        "React",
        "Redux",
        "REST API",
        "Tailwind CSS",
        "JavaScript",
      ],
      github: "https://github.com/Shreyash193/Food-Villa",
      liveDemo: "",
    },
  ];

  return (
    <section id="projects" className="bg-[#09090b] py-24">
      <div className="mx-auto max-w-6xl px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-accent">
            WHAT I'VE BUILT
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Featured <span className="text-accent">Projects.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
            A collection of projects where I've explored full-stack
            development, real-time applications, AI integration,
            and practical software solutions.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#111115] p-7 transition-all duration-300 hover:border-purple-400/40 sm:p-8"
            >

              {/* Project Header */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-accent">
                  <Code2 size={24} />
                </div>

                <span className="text-3xl font-bold text-white/10">
                  {project.number}
                </span>
              </div>

              {/* Project Details */}
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                {project.category}
              </p>

              <h3 className="mb-4 text-2xl font-bold text-white transition-colors group-hover:text-accent">
                {project.title}
              </h3>

              <p className="mb-7 flex-1 text-sm leading-8 text-zinc-400">
                {project.description}
              </p>

              {/* Technology Tags */}
              <div className="mb-8 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex flex-wrap items-center gap-5 border-t border-white/10 pt-5">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-accent"
                >
                  <CodeXml size={18} />
                  GitHub
                  <ArrowUpRight size={14} />
                </a>

                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-accent"
                  >
                    <Globe size={17} />
                    Live Demo
                    <ArrowUpRight size={14} />
                  </a>
                )}

              </div>
            </motion.div>
          ))}

        </div>

        {/* More Projects */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/Shreyash193"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-accent hover:text-accent"
          >
            <CodeXml size={18} />
            Explore More on GitHub
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
