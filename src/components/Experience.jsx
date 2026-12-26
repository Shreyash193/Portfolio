
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

function Experience() {
  const experiences = [
    {
      company: "Jio Platforms Limited",
      role: "Software Engineer",
      duration: "September 2026 - Present",
      location: "Mumbai, India",
      type: "Full-time / Contract",
      description:
        "Working on backend development for enterprise applications, focusing on REST APIs, database optimization, and large-scale data processing.",
      responsibilities: [
        "Developed an employee registration automation API that streamlined image upload, feature extraction, and database registration, reducing processing time from approximately 15 minutes to under 30 seconds per employee.",
        "Worked on MongoDB date-range filtering and migration APIs to efficiently process and migrate millions of records into separate collections.",
        "Developed and maintained backend APIs using Go and Node.js, integrating MongoDB, Redis, and Elasticsearch.",
        "Worked on API rate limiting and backend performance improvements for reliable service handling.",
      ],
      technologies: [
        "Go",
        "Node.js",
        "MongoDB",
        "Redis",
        "Elasticsearch",
        "REST APIs",
      ],
    },
    {
      company: "Sahas Labs",
      role: "Software Developer - Full Stack",
      duration: "April 2025 - May 2026",
      location: "India",
      type: "Full-time",
      description:
        "Developed full-stack web applications with a focus on frontend performance, backend integration, authentication, and access control.",
      responsibilities: [
        "Developed an ERD Management Tool using React.js and Node.js to simplify database entity relationship management.",
        "Integrated Supabase and TimescaleDB for data management and application workflows.",
        "Implemented role-based access control using ZITADEL and OpenFGA across multiple API endpoints.",
        "Improved React page-load performance by approximately 25% and optimized Docker-based development workflows.",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Supabase",
        "PostgreSQL",
        "ZITADEL",
        "OpenFGA",
        "Docker",
      ],
    },
  ];

  return (
    <section id="experience" className="bg-[#0d0d10] py-24">

      <div className="mx-auto max-w-6xl px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-accent">
            MY JOURNEY
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Work <span className="text-accent">Experience.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
            My professional journey, the products I've worked on,
            and the engineering problems I've helped solve.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative ml-3 border-l border-purple-400/30 pl-8 sm:ml-5 sm:pl-12">

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative mb-14 last:mb-0"
            >

              {/* Timeline Dot */}
              <div className="absolute -left-[42px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-[#0d0d10] sm:-left-[62px]">
                <div className="h-2 w-2 rounded-full bg-accent" />
              </div>

              {/* Experience Card */}
              <div className="rounded-2xl border border-white/10 bg-[#111115] p-6 transition-all hover:border-purple-400/40 sm:p-8">

                {/* Header */}
                <div className="flex flex-col justify-between gap-5 md:flex-row">

                  <div>
                    <div className="mb-3 flex items-center gap-2 text-accent">
                      <BriefcaseBusiness size={19} />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        {experience.type}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white">
                      {experience.role}
                    </h3>

                    <h4 className="mt-2 text-lg font-semibold text-accent">
                      {experience.company}
                    </h4>
                  </div>

                  <div className="flex flex-col gap-3 text-sm text-zinc-400">

                    <div className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      {experience.duration}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      {experience.location}
                    </div>

                  </div>

                </div>

                {/* Description */}
                <p className="mt-6 text-sm leading-7 text-zinc-400">
                  {experience.description}
                </p>

                {/* Responsibilities */}
                <div className="mt-7">
                  <h5 className="mb-4 text-sm font-semibold text-white">
                    Key Contributions
                  </h5>

                  <ul className="space-y-4">

                    {experience.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm leading-7 text-zinc-400"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}

                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-7 border-t border-white/10 pt-6">

                  <h5 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Technologies Used
                  </h5>

                  <div className="flex flex-wrap gap-2">

                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-purple-400/20 bg-purple-500/5 px-3 py-2 text-xs text-purple-300"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Experience;
