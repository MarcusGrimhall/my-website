import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="hero-content"
        >
          {/* TODO: byt ut mot din egen formulering */}
          <h1 className="hero-title">
            Hi, I'm Marcus Grimhall.
            <br />
            I build <span className="text-gradient">things for the web</span>.
          </h1>

          <p className="hero-subtitle">
            A Swedish-based developer open for new opportunities and
            interesting problems.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="hero-btn hero-btn-primary">
              See my work
              <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="hero-btn hero-btn-ghost">
              About me
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
