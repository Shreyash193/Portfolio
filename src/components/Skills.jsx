
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  Layers,
} from "lucide-react";

function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 size={22} />,
      skills: ["JavaScript", "Go", "C++", "SQL"],
    },
    {
      title: "Frontend Development",
      icon: <Monitor size={22} />,
      skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      icon: <Server size={22} />,
      skills: ["Node.js", "Express.js", "REST APIs", "Golang"],
    },
    {
      title: "Databases & Caching",
      icon: <Database size={22} />,
      skills: ["MongoDB", "PostgreSQL", "Redis", "Elasticsearch"],
    },
    {
      title: "Tools & Technologies",
      icon: <Wrench size={22} />,
      skills: ["Git", "GitHub", "Docker", "Postman"],
    },
    {
      title: "Currently Learning",
      icon: <Layers size={22} />,
      skills: ["Apache Kafka", "System Design", "Distributed Systems"],
    },
  ];

  return (
    <section id="skills" className="bg-[#09090b] py-24">

      <div className="mx-auto max-w-6xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-accent">
            MY TECH STACK
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Technical <span className="text-accent">Skills.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
            Technologies and tools I use to build applications,
            develop backend services, manage databases, and
            solve engineering problems.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-xl border border-white/10 bg-[#111115] p-6 transition-colors hover:border-purple-400/40"
            >

              {/* Category Heading */}
              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-lg bg-purple-500/10 p-3 text-accent">
                  {category.icon}
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>

              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300 transition-all hover:border-accent/50 hover:bg-purple-500/10 hover:text-accent"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
