import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Linkedin, Github, X } from "lucide-react";
import { CONTACT, isConfigured } from "../data/contact";
import "./ContactDock.css";

type EntryId = "phone" | "email" | "linkedin" | "github";

interface Entry {
  id: EntryId;
  label: string;
  icon: typeof Phone;
  value: string;
  href: string;
  display: string;
  /** Links that stay in the same tab (tel:/mailto:). */
  sameTab: boolean;
}

const entries: Entry[] = [
  {
    id: "phone",
    label: "Phone",
    icon: Phone,
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    display: CONTACT.phone,
    sameTab: true,
  },
  {
    id: "email",
    label: "Email",
    icon: Mail,
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    display: CONTACT.email,
    sameTab: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: Linkedin,
    value: CONTACT.linkedin,
    href: CONTACT.linkedin,
    display: CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    sameTab: false,
  },
  {
    id: "github",
    label: "GitHub",
    icon: Github,
    value: CONTACT.github,
    href: CONTACT.github,
    display: CONTACT.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    sameTab: false,
  },
];

const ContactDock = () => {
  const [openId, setOpenId] = useState<EntryId | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  // Close on outside click and on Escape
  useEffect(() => {
    if (!openId) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setOpenId(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openId]);

  const openEntry = entries.find((entry) => entry.id === openId) ?? null;

  return (
    <div className="contact-dock" ref={dockRef}>
      <AnimatePresence mode="wait">
        {openEntry && (
          <motion.div
            key={openEntry.id}
            className="contact-dock-panel"
            role="dialog"
            aria-label={`${openEntry.label} details`}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <div className="contact-dock-panel-header">
              <span className="contact-dock-panel-title">{openEntry.label}</span>
              <button
                type="button"
                className="contact-dock-close"
                onClick={() => setOpenId(null)}
                aria-label="Close"
              >
                <X size={14} />
              </button>
            </div>

            {isConfigured(openEntry.value) ? (
              <a
                href={openEntry.href}
                className="contact-dock-value"
                target={openEntry.sameTab ? undefined : "_blank"}
                rel={openEntry.sameTab ? undefined : "noopener noreferrer"}
              >
                {openEntry.display}
              </a>
            ) : (
              <span className="contact-dock-value contact-dock-value-empty">
                Not set yet
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="contact-dock-icons">
        {entries.map((entry) => {
          const Icon = entry.icon;
          const isActive = openId === entry.id;

          return (
            <button
              key={entry.id}
              type="button"
              className={isActive ? "contact-dock-btn contact-dock-btn-active" : "contact-dock-btn"}
              onClick={() => setOpenId(isActive ? null : entry.id)}
              aria-label={entry.label}
              aria-expanded={isActive}
            >
              <Icon size={18} />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ContactDock;
