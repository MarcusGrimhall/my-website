import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ChatInterface from "@/components/ChatInterface";
import ContactDock from "@/components/ContactDock";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import "./Index.css";

const Index = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [initialMessage, setInitialMessage] = useState("");
  const location = useLocation();

  // Scroll to the About section when arriving at /#about from another page.
  useEffect(() => {
    if (isChatOpen || location.hash !== "#about") return;
    // Wait a frame so the section is mounted before scrolling.
    const id = requestAnimationFrame(() => {
      document
        .getElementById("about")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(id);
  }, [location.hash, isChatOpen]);

  const handleSendMessage = (message: string) => {
    setInitialMessage(message);
    setIsChatOpen(true);
  };

  const handleBack = () => {
    setIsChatOpen(false);
  };

  return (
    <main className={isChatOpen ? "index-page index-page-chat" : "index-page"}>
      <AnimatePresence mode="wait">
        {!isChatOpen ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar />
            <Hero onSendMessage={handleSendMessage} />
            <About />
          </motion.div>
        ) : (
          <ChatInterface
            key="chat"
            initialMessage={initialMessage}
            onBack={handleBack}
          />
        )}
      </AnimatePresence>

      <ContactDock />
    </main>
  );
};

export default Index;
