
import { motion } from "framer-motion";
import { Code2, Award, ExternalLink } from "lucide-react";

const codingProfiles = [
  {
    name: "LeetCode",
    image: "/leetcode.png",
    username: "shreyashgore193",
    url: "https://leetcode.com/u/shreyashgore193/",
  },
  {
    name: "GeeksforGeeks",
    image: "/gfg.jpeg",
    username: "shreyashgore193",
    url: "https://www.geeksforgeeks.org/profile/shreyashgore193",
  },
];

const certificates = [
  {
    name: "SQL – Intermediate",
    platform: "HackerRank",
    image: "/hackerrank-sql.png",
    url: "https://www.hackerrank.com/certificates/149fe29331f9",
  },
  {
    name: "C++ – Intermediate",
    platform: "HackerRank",
    image: "/hackerrank-cpp.png",
    url: "#",
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="bg-background px-6 py-24 text-white md:px-12"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            My Achievements
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Coding & Certifications
            <span className="text-accent">.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Explore my coding profiles and certifications that reflect
            my continuous learning and problem-solving journey.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Coding Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white/10 bg-surface p-6 md:p-8"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-xl bg-accent/10 p-3">
                <Code2 className="h-6 w-6 text-accent" />
              </div>

              <div>
                <h3 className="text-xl font-semibold">Coding Profiles</h3>
                <p className="mt-1 text-sm text-muted">
                  Find me on coding platforms
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {codingProfiles.map((profile, index) => (
                <motion.a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-background p-4 transition hover:border-accent/50"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                    <img
                      src={profile.image}
                      alt={`${profile.name} logo`}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold transition group-hover:text-accent">
                      {profile.name}
                    </h4>
                    <p className="mt-1 truncate text-sm text-muted">
                      {profile.username}
                    </p>
                  </div>

                  <ExternalLink className="h-5 w-5 shrink-0 text-muted transition group-hover:text-accent" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Certificates */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-surface p-6 md:p-8"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-xl bg-accent/10 p-3">
                <Award className="h-6 w-6 text-accent" />
              </div>

              <div>
                <h3 className="text-xl font-semibold">Certificates</h3>
                <p className="mt-1 text-sm text-muted">
                  Professional certifications
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {certificates.map((certificate, index) => (
                <motion.a
                  key={certificate.name}
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-background p-4 transition hover:border-accent/50"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                    <img
                      src={certificate.image}
                      alt={`${certificate.platform} certificate`}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold transition group-hover:text-accent">
                      {certificate.name}
                    </h4>
                    <p className="mt-1 text-sm text-muted">
                      {certificate.platform}
                    </p>
                  </div>

                  <ExternalLink className="h-5 w-5 shrink-0 text-muted transition group-hover:text-accent" />
                </motion.a>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;
