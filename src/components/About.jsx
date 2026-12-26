
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Server,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

function About() {
  const highlights = [
    {
      icon: <Server size={22} />,
      title: "Backend Development",
      description: "Building scalable APIs and backend services.",
    },
    {
      icon: <Database size={22} />,
      title: "Database Management",
      description: "Working with MongoDB, PostgreSQL and Redis.",
    },
    {
      icon: <Code2 size={22} />,
      title: "Full Stack Development",
      description: "Developing modern web applications using React and Node.js.",
    },
    {
      icon: <Rocket size={22} />,
      title: "Problem Solving",
      description: "Optimizing performance and solving complex engineering problems.",
    },
  ];

  return (
    <section id="about" className="relative bg-[#0d0d10] py-24">

      <div className="mx-auto max-w-6xl px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-accent">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            About <span className="text-accent">Me.</span>
          </h2>
        </motion.div>

        {/* About Content */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >

            <h3 className="text-2xl font-semibold leading-relaxed text-white">
              Turning complex problems into
              <span className="text-accent"> practical solutions.</span>
            </h3>

            <p className="text-base leading-8 text-zinc-400">
              I'm a Software Engineer with experience in building
              backend systems, REST APIs, and full-stack applications.
              I enjoy designing efficient solutions that solve real-world
              problems and improve application performance.
            </p>

            <p className="text-base leading-8 text-zinc-400">
              Currently, I work at Jio Platforms, where I contribute
              to backend development, API optimization, database
              operations, and large-scale data processing using
              technologies like Go, Node.js, MongoDB, and Redis.
            </p>

            <p className="text-base leading-8 text-zinc-400">
              Previously, I worked at Sahas Labs as a Full Stack
              Developer, developing web applications and implementing
              backend integrations, authentication, and role-based
              access control.
            </p>

            <p className="text-base leading-8 text-zinc-400">
              I'm continuously learning and improving my engineering
              skills, exploring technologies like Apache Kafka,
              distributed systems, and scalable backend architecture.
            </p>

            <a
              href="#experience"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent transition-all hover:gap-4"
            >
              Explore My Experience
              <ArrowUpRight size={18} />
            </a>

          </motion.div>

          {/* Right Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >

            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/40"
              >

                <div className="mb-5 inline-flex rounded-lg bg-purple-500/10 p-3 text-accent">
                  {item.icon}
                </div>

                <h4 className="mb-3 text-lg font-semibold text-white">
                  {item.title}
                </h4>

                <p className="text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>

              </motion.div>
            ))}

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default About;
