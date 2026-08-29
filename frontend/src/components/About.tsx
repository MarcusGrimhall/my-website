import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-grid">
          {/* Left: greeting and info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="about-content-wrapper"
          >
            <div className="about-header">
              <p className="about-label">About</p>
              <h2 className="about-heading">
                Hi, I'm <span className="text-gradient">Marcus</span>
              </h2>
            </div>

            {/* TODO: byt ut mot din egen text */}
            <p className="about-text">
              Placeholder text. This is where a couple of sentences about who you
              are, what you build and what you are drawn to will go.
            </p>
            <p className="about-text about-text-secondary">
              A second paragraph for background, studies or what you are working
              on right now.
            </p>

            <dl className="about-facts">
              <div className="about-fact">
                <dt className="about-fact-label">Based in</dt>
                <dd className="about-fact-value">TODO</dd>
              </div>
              <div className="about-fact">
                <dt className="about-fact-label">Focus</dt>
                <dd className="about-fact-value">TODO</dd>
              </div>
              <div className="about-fact">
                <dt className="about-fact-label">Currently</dt>
                <dd className="about-fact-value">TODO</dd>
              </div>
            </dl>
          </motion.div>

          {/* Right: cut-out portrait */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="about-image-wrapper"
          >
            {/* TODO: lagg en frilagd PNG med transparent bakgrund i frontend/public/ */}
            <img
              src="/placeholder.svg"
              alt="Marcus Grimhall"
              className="about-image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
