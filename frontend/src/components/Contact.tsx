import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { FORMSPREE_ENDPOINT, FORMSPREE_ID, isConfigured } from "../data/contact";
import "./Contact.css";

type Status = "idle" | "submitting" | "success" | "error";

const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formReady = isConfigured(FORMSPREE_ID);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formReady || status === "submitting") return;

    const form = e.currentTarget;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const data = await response.json().catch(() => null);
      setErrorMessage(
        data?.errors?.[0]?.message ?? "Something went wrong. Please try again."
      );
      setStatus("error");
    } catch {
      setErrorMessage("Could not reach the server. Please check your connection.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="contact-label">Contact</p>
            <h2 className="contact-heading">
              Let's <span className="text-gradient">work</span>
              <br />together
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="contact-content-wrapper"
          >
            <p className="contact-text">
              Have a project in mind or just want to chat? I'd love to hear from you.
              Drop me a message and I'll get back to you as soon as possible.
            </p>

            {!formReady && (
              <div className="form-notice form-notice-warning">
                <AlertCircle size={16} />
                <span>
                  The form is not connected yet. Add your Formspree ID in{" "}
                  <code>src/data/contact.ts</code>.
                </span>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div>
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="form-input"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  className="form-input"
                />
              </div>
              <div>
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project..."
                  className="form-textarea"
                />
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={!formReady || status === "submitting"}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="form-spinner" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>

              {status === "success" && (
                <div className="form-notice form-notice-success" role="status">
                  <CheckCircle2 size={16} />
                  <span>Thanks! Your message is on its way.</span>
                </div>
              )}

              {status === "error" && (
                <div className="form-notice form-notice-error" role="alert">
                  <AlertCircle size={16} />
                  <span>{errorMessage}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
