import { motion } from "framer-motion";
import "./About.css";

/* TODO: byt ut allt innehall har mot ditt eget */
const skills = [
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "SQL",
  "Git",
];

const experience = [
  { role: "Role title", place: "Company", period: "2024 - now" },
  { role: "Role title", place: "Company", period: "2022 - 2024" },
];

const education = [
  { degree: "Degree", place: "University", period: "2019 - 2022" },
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-grid">
          {/* Left: portrait and text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="about-main"
          >
            {/* TODO: lagg ett foto pa dig i frontend/public/ och peka hit */}
            <img
              src="/placeholder.svg"
              alt="Marcus Grimhall"
              className="about-portrait"
            />

            <p className="about-label">About</p>
            <h1 className="about-heading">
              A bit about <span className="text-gradient">me</span>
            </h1>

            <p className="about-text">
              Placeholder text. A couple of sentences about who you are, what you
              enjoy building and what kind of problems you like to work on.
            </p>
            <p className="about-text">
              A second paragraph for background, what you are doing right now and
              what you are looking for next.
            </p>
          </motion.div>

          {/* Right: quick reference */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="about-sidebar"
          >
            <div className="about-card">
              <h2 className="about-card-title">Skills</h2>
              <ul className="about-tags">
                {skills.map((skill) => (
                  <li key={skill} className="about-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-card">
              <h2 className="about-card-title">Experience</h2>
              <ul className="about-entries">
                {experience.map((item) => (
                  <li key={`${item.role}-${item.period}`} className="about-entry">
                    <span className="about-entry-role">{item.role}</span>
                    <span className="about-entry-meta">
                      {item.place} · {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-card">
              <h2 className="about-card-title">Education</h2>
              <ul className="about-entries">
                {education.map((item) => (
                  <li key={item.degree} className="about-entry">
                    <span className="about-entry-role">{item.degree}</span>
                    <span className="about-entry-meta">
                      {item.place} · {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default About;
