"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { cn } from "@/utils/cn";
import { portfolioData } from "@/data/portfolio";

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
        { role: 'ai', text: "Hello! Ask me about Satyam's work, skills, projects, education or contact details." }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const toggleChat = () => setIsOpen(!isOpen);

    useEffect(() => {
        if (messages.length > 1) {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput("");

        // Answer after a short pause
        setTimeout(() => {
            const response = generateResponse(userMsg);
            setMessages(prev => [...prev, { role: 'ai', text: response }]);
        }, 500);
    };

    const generateResponse = (message: string): string => {
        const { personal, skills, projects, experience, education } = portfolioData;
        // Matches the start of whole words, so "hi" is not found inside "which" or "his".
        const asks = (...words: string[]) => new RegExp(`\\b(${words.join("|")})`, "i").test(message);

        if (asks("contact", "e-?mail", "phone", "hire", "hiring", "call", "reach", "number")) {
            return `You can email Satyam at ${personal.email} or call ${personal.phone}.`;
        }

        if (asks("resume", "cv\\b")) {
            return "Use the Download CV button in the About section to get his resume.";
        }

        if (asks("skill", "stack", "tech", "language", "tools?\\b")) {
            return `Satyam works with ${skills.join(", ")}.`;
        }

        if (asks("project", "portfolio", "built", "apps?\\b", "websites?\\b")) {
            return `Some of his projects: ${projects.map(p => p.title).join(", ")}. You can open them in the Work section.`;
        }

        if (asks("educat", "degree", "study", "studied", "college", "university", "mca\\b", "bca\\b")) {
            const latest = education[0];
            return `Satyam completed his ${latest.degree} at ${latest.institution} (${latest.year}).`;
        }

        if (asks("experience", "work", "jobs?\\b", "company", "freelanc", "intern")) {
            return experience.map(e => `${e.role}, ${e.company} (${e.year})`).join(". ") + ".";
        }

        if (asks("where", "location", "city", "based")) {
            return `Satyam is based in ${personal.location}.`;
        }

        if (asks("about", "who", "satyam")) {
            return personal.about;
        }

        if (asks("hi\\b", "hello", "hey\\b", "namaste")) {
            return "Hello! What would you like to know about Satyam?";
        }

        return "I can only answer about Satyam's skills, projects, experience, education and contact details.";
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            <div
                className={cn(
                    "bg-zinc-900 border border-zinc-700 w-80 md:w-96 h-96 rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 origin-bottom-right mb-4",
                    isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
                )}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-4 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-white font-bold">
                        <Bot size={20} />
                        <span>Ask about Satyam</span>
                    </div>
                    <button onClick={toggleChat} aria-label="Close chat" className="text-white/80 hover:text-white">
                        <X size={18} />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-black/20">
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            className={cn(
                                "p-3 rounded-lg text-sm max-w-[80%] animate-in fade-in slide-in-from-bottom-2 duration-300",
                                msg.role === 'ai'
                                    ? "bg-zinc-800 text-gray-200 self-start rounded-tl-none"
                                    : "bg-cyan-600 text-white self-end ml-auto rounded-tr-none"
                            )}
                        >
                            {msg.text}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-3 bg-zinc-800 border-t border-zinc-700 flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask something..."
                        aria-label="Your question"
                        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                    <button
                        onClick={handleSend}
                        className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded-md transition-colors"
                        aria-label="Send"
                        disabled={!input.trim()}
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>

            {/* Trigger Button */}
            <button
                onClick={toggleChat}
                aria-label={isOpen ? "Close chat" : "Open chat"}
                className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300 group"
            >
                <MessageCircle size={28} className={cn("transition-all duration-300", isOpen ? "rotate-90 scale-0 opacity-0 absolute" : "scale-100 opacity-100")} />
                <X size={28} className={cn("transition-all duration-300", isOpen ? "scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0 absolute")} />
            </button>
        </div>
    );
}
