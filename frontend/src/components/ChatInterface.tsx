import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Send, User, Sparkles, ArrowUpRight } from "lucide-react";
import { findAnswer, suggestedEntries } from "../lib/retrieval";
import type { KnowledgeLink } from "../data/knowledge";
import "./ChatInterface.css";

interface Message {
    id: string;
    text: string;
    sender: "user" | "bot";
    timestamp: Date;
    links?: KnowledgeLink[];
}

interface ChatInterfaceProps {
    initialMessage?: string;
    /** Omitted when the chat is embedded in a page rather than taking it over. */
    onBack?: () => void;
    /** Render inline inside a section instead of as a full-screen overlay. */
    embedded?: boolean;
}

const NO_ANSWER =
    "I don't have anything on that yet. Try asking about my background, skills, experience, projects, or how to get in touch.";

const WELCOME =
    "Ask me about Marcus - his background, skills, experience or projects. Answers come from a small knowledge base he wrote himself, so this never makes things up.";

/** Small delay before answering; instant replies read as broken. */
const THINKING_MS = 320;

const ChatInterface = ({ initialMessage, onBack, embedded = false }: ChatInterfaceProps) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [hasAsked, setHasAsked] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<number | null>(null);

    const addMessage = useCallback(
        (text: string, sender: "user" | "bot", links?: KnowledgeLink[]) => {
            setMessages((prev) => [
                ...prev,
                {
                    id: `${Date.now()}-${prev.length}`,
                    text,
                    sender,
                    timestamp: new Date(),
                    links,
                },
            ]);
        },
        []
    );

    const ask = useCallback(
        (question: string) => {
            const trimmed = question.trim();
            if (!trimmed) return;

            setHasAsked(true);
            addMessage(trimmed, "user");
            setIsTyping(true);

            if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
            timeoutRef.current = window.setTimeout(() => {
                const result = findAnswer(trimmed);
                if (result) {
                    addMessage(result.entry.answer, "bot", result.entry.links);
                } else {
                    addMessage(NO_ANSWER, "bot");
                }
                setIsTyping(false);
            }, THINKING_MS);
        },
        [addMessage]
    );

    // Greeting on mount, then any question passed in from outside.
    useEffect(() => {
        addMessage(WELCOME, "bot");
        if (initialMessage) ask(initialMessage);
        // Intentionally runs once.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
        };
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, [messages, isTyping]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        ask(inputValue);
        setInputValue("");
    };

    const suggestions = suggestedEntries();

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 16 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={embedded ? "chat-interface chat-interface-embedded" : "chat-interface"}
        >
            <div className="chat-body">
                <header className="chat-header">
                    {onBack ? (
                        <button onClick={onBack} className="chat-back-btn" aria-label="Back">
                            <ArrowLeft size={20} />
                            <span>Back</span>
                        </button>
                    ) : (
                        <div className="chat-header-spacer" />
                    )}
                    <div className="chat-header-title">
                        <Sparkles className="chat-header-icon" size={18} />
                        <span>Ask about Marcus</span>
                    </div>
                    <div className="chat-header-spacer" />
                </header>

                <div className="chat-messages" role="log" aria-live="polite">
                    <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`chat-message ${msg.sender === "user" ? "user-message" : "bot-message"}`}
                            >
                                <div className="message-avatar">
                                    {msg.sender === "user" ? (
                                        <User size={16} />
                                    ) : (
                                        <Sparkles size={16} />
                                    )}
                                </div>
                                <div className="message-content">
                                    <p>{msg.text}</p>

                                    {msg.links && msg.links.length > 0 && (
                                        <div className="message-links">
                                            {msg.links.map((link) => (
                                                <Link
                                                    key={link.to}
                                                    to={link.to}
                                                    className="message-link"
                                                >
                                                    {link.label}
                                                    <ArrowUpRight size={13} />
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    <span className="message-time">
                                        {msg.timestamp.toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="chat-message bot-message"
                        >
                            <div className="message-avatar">
                                <Sparkles size={16} />
                            </div>
                            <div className="message-content typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {!hasAsked && suggestions.length > 0 && (
                    <div className="chat-suggestions">
                        {suggestions.map((entry) => (
                            <button
                                key={entry.id}
                                type="button"
                                className="chat-suggestion"
                                onClick={() => ask(entry.questions[0] ?? entry.title)}
                            >
                                {entry.title}
                            </button>
                        ))}
                    </div>
                )}

                <footer className="chat-input-area">
                    <form onSubmit={handleSubmit} className="chat-input-form">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask a question..."
                            className="chat-input-field"
                            aria-label="Ask a question"
                        />
                        <button
                            type="submit"
                            className="chat-send-btn"
                            disabled={!inputValue.trim()}
                            aria-label="Send"
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </footer>
            </div>
        </motion.div>
    );
};

export default ChatInterface;
