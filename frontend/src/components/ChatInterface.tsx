import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, User, Bot, Sparkles } from "lucide-react";
import "./ChatInterface.css";

interface Message {
    id: string;
    text: string;
    sender: "user" | "bot";
    timestamp: Date;
}

interface ChatInterfaceProps {
    initialMessage?: string;
    /** Omitted when the chat is embedded in a page rather than taking it over. */
    onBack?: () => void;
    /** Render inline inside a section instead of as a full-screen overlay. */
    embedded?: boolean;
}

const ChatInterface = ({ initialMessage, onBack, embedded = false }: ChatInterfaceProps) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (initialMessage) {
            addMessage(initialMessage, "user");
            // Simulate bot response
            setIsTyping(true);
            setTimeout(() => {
                addMessage("Hej! Kul att du vill prata UX. Vad funderar du på?", "bot");
                setIsTyping(false);
            }, 1500);
        }
    }, [initialMessage]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const addMessage = (text: string, sender: "user" | "bot") => {
        const newMessage: Message = {
            id: Date.now().toString(),
            text,
            sender,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, newMessage]);
    };

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputValue.trim()) return;

        addMessage(inputValue, "user");
        setInputValue("");
        setIsTyping(true);

        // Simulate bot response
        setTimeout(() => {
            const responses = [
                "Det är en intressant fråga! Inom UX är användarens behov alltid i fokus.",
                "Absolut, designsystem är nyckeln till skalbarhet.",
                "Jag har arbetat mycket med just det på Volvo Group.",
                "Vill du se några case som berör detta?",
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, "bot");
            setIsTyping(false);
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={embedded ? "chat-interface chat-interface-embedded" : "chat-interface"}
        >
            {/* Blurred chat content beneath the overlay */}
            <div className="chat-blur-wrapper">
                <header className="chat-header">
                    {onBack ? (
                        <button onClick={onBack} className="chat-back-btn" aria-label="Tillbaka">
                            <ArrowLeft size={20} />
                            <span>Back</span>
                        </button>
                    ) : (
                        <div className="chat-header-spacer" />
                    )}
                    <div className="chat-header-title">
                        <Sparkles className="chat-header-icon" size={18} />
                        <span>Marcus's twin</span>
                    </div>
                    <div className="chat-header-spacer" />
                </header>

                <div className="chat-messages">
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`chat-message ${msg.sender === "user" ? "user-message" : "bot-message"}`}
                            >
                                <div className="message-avatar">
                                    {msg.sender === "user" ? (
                                        <User size={16} />
                                    ) : (
                                        <img src="/placeholder.svg" alt="Marcus AI" className="w-full h-full object-cover rounded-full" />
                                    )}
                                </div>
                                <div className="message-content">
                                    <p>{msg.text}</p>
                                    <span className="message-time">
                                        {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="chat-message bot-message"
                        >
                            <div className="message-avatar">
                                <img src="/placeholder.svg" alt="Marcus AI" className="w-full h-full object-cover rounded-full" />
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

                <footer className="chat-input-area">
                    <form onSubmit={handleSendMessage} className="chat-input-form">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Skriv ett meddelande..."
                            className="chat-input-field"
                        />
                        <button type="submit" className="chat-send-btn" disabled={!inputValue.trim()}>
                            <Send size={20} />
                        </button>
                    </form>
                </footer>
            </div>

            {/* Coming Soon overlay */}
            <div className="chat-coming-soon-overlay">
                <motion.div
                    className="chat-coming-soon-card"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                >
                    <Sparkles className="coming-soon-icon" size={32} />
                    <h2 className="coming-soon-title">Coming Soon</h2>
                    <p className="coming-soon-subtitle">
                        Marcus's AI twin is currently in training.<br />
                        Check back soon!
                    </p>
                    {onBack && (
                        <button onClick={onBack} className="coming-soon-back-btn">
                            <ArrowLeft size={16} />
                            Go back
                        </button>
                    )}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default ChatInterface;
