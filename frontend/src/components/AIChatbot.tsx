import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface Message {
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  actions?: { label: string; value: string }[];
}

export const AIChatbot = () => {
  const location = useLocation();

  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          sender: "bot",
          text: "Ask about Umesh's projects, stack, experience, or how to get in touch.",
          timestamp: new Date(),
          actions: [
            { label: "Projects", value: "projects" },
            { label: "Tech stack", value: "skills" },
            { label: "Contact", value: "contact" },
            { label: "Experience", value: "experience" },
          ],
        },
      ]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const API_BASE = (import.meta.env.DEV ? "http://localhost:5000/api" : "/api").replace(/\/$/, "");

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    if (textToSend === "email_link") {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=darlamiumesh123@gmail.com",
        "_blank"
      );
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Opened email draft to darlamiumesh123@gmail.com.",
          timestamp: new Date(),
        },
      ]);
      return;
    }

    const newMsg: Message = {
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      const chatHistory = messages.map((m) => ({
        role: m.sender === "bot" ? "model" : "user",
        content: m.text,
      }));

      const res = await fetch(`${API_BASE}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: data.response, timestamp: new Date() },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "Unable to reach the assistant right now. Try again shortly.",
            timestamp: new Date(),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Connection failed. Ensure the backend server is running.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <div
        className="fixed bottom-[68px] right-4 z-[110]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-center gap-2.5">
          <AnimatePresence>
            {isHovered && !isOpen && (
              <motion.div
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 6 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.08)] whitespace-nowrap"
              >
                Ask assistant
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !isOpen)}
            aria-label={isOpen ? "Close assistant" : "Open assistant"}
            className="w-11 h-11 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.14)] transition-colors duration-150 active:scale-[0.97]"
          >
            {isOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <MessageSquare className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[124px] right-4 w-[calc(100vw-32px)] sm:w-[376px] h-[480px] rounded-2xl border border-border bg-card shadow-[0_12px_32px_rgba(0,0,0,0.12)] flex flex-col overflow-hidden z-[120]"
          >
            <div className="px-4 py-3 bg-secondary/60 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/profile.png"
                  alt="Umesh Darlami"
                  className="w-8 h-8 rounded-full object-cover border border-border"
                />
                <div>
                  <h3 className="font-medium text-sm text-foreground leading-tight">
                    Umesh Assistant
                  </h3>
                  <span className="text-xs text-muted-foreground font-mono">
                    Portfolio Q&A
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="h-8 w-8 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex gap-2 max-w-[85%] ${
                      msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        msg.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary border border-border text-muted-foreground"
                      }`}
                    >
                      {msg.sender === "user" ? (
                        <User className="h-3.5 w-3.5" strokeWidth={1.5} />
                      ) : (
                        <Bot className="h-3.5 w-3.5" strokeWidth={1.5} />
                      )}
                    </div>
                    <div className="space-y-2">
                      <div
                        className={`px-3 py-2 rounded-xl text-xs leading-relaxed whitespace-pre-line ${
                          msg.sender === "user"
                            ? "bg-primary text-primary-foreground rounded-tr-sm"
                            : "bg-secondary border border-border rounded-tl-sm text-foreground"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {msg.actions.map((act) => (
                            <button
                              key={act.label}
                              onClick={() => handleSend(act.value)}
                              className="text-xs px-2.5 py-1 rounded-md border border-border bg-background hover:bg-secondary transition-colors duration-150 text-foreground font-medium inline-flex items-center gap-1"
                            >
                              <span>{act.label}</span>
                              <ArrowRight className="h-3 w-3 text-muted-foreground" strokeWidth={1.5} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-secondary border border-border flex items-center justify-center">
                      <Bot className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.5} />
                    </div>
                    <div className="px-3 py-2 bg-secondary border border-border rounded-xl rounded-tl-sm text-xs text-muted-foreground font-mono">
                      Thinking...
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputText);
              }}
              className="p-3 bg-secondary/40 border-t border-border flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about Umesh"
                className="flex-1 bg-background border border-border focus:border-primary focus:outline-none rounded-lg px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground"
              />
              <Button
                type="submit"
                size="icon"
                className="h-8 w-8 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
