import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import ChatInterface from "@/components/ChatInterface";
import ContactDock from "@/components/ContactDock";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <main className="about-page">
      <Navbar />

      <About />

      <section className="about-chat-section">
        <div className="about-chat-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="about-chat-header"
          >
            <p className="about-chat-label">Ask me anything</p>
            <h2 className="about-chat-heading">
              Talk to my <span className="text-gradient">digital twin</span>
            </h2>
            <p className="about-chat-text">
              A chatbot trained on my background, so you can ask about my work
              without waiting for a reply.
            </p>
          </motion.div>

          <ChatInterface embedded />
        </div>
      </section>

      <ContactDock />
    </main>
  );
};

export default AboutPage;
