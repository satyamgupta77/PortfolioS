"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { cn } from "@/utils/cn";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "@/data/portfolio";

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
        { role: 'ai', text: "Hello! I'm Satyam's AI Assistant. Ask me anything about his work, skills, or experience!" }
    ]);
    const [input, setInput] = useState("");
    const chatRef = useRef(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const toggleChat = () => setIsOpen(!isOpen);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput("");

        // Simulate AI response
        setTimeout(() => {
            const response = generateResponse(userMsg);
            setMessages(prev => [...prev, { role: 'ai', text: response }]);
        }, 1000);
    };

    const generateResponse = (message: string): string => {
        const msg = message.toLowerCase();

        // Greetings
        if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
            return "Hello! I'm Satyam's AI assistant. How can I help you today?";
        }

        // About
        if (msg.includes("about") || msg.includes("who is") || msg.includes("satyam")) {
            return portfolioData.personal.about;
        }

        // Skills
        if (msg.includes("skill") || msg.includes("stack") || msg.includes("technology")) {
            const topSkills = portfolioData.skills.slice(0, 5).map(s => s.name).join(", ");
            return `Satyam is proficient in ${topSkills}, and more. He specializes in the MERN stack.`;
        }

        // Projects
        if (msg.includes("project") || msg.includes("work") || msg.includes("portfolio")) {
            const projectNames = portfolioData.projects.map(p => p.title).join(", ");
            return `Satyam has worked on several projects including: ${projectNames}. You can view them in the 'Work' section!`;
        }

        // Contact
        if (msg.includes("contact") || msg.includes("email") || msg.includes("phone") || msg.includes("hire")) {
            return `You can reach Satyam via email at ${portfolioData.personal.email} or phone at ${portfolioData.personal.phone}.`;
        }

        // Education
        if (msg.includes("education") || msg.includes("degree") || msg.includes("study") || msg.includes("college")) {
            const latest = portfolioData.education[0];
            return `Satyam is currently pursuing his ${latest.degree} from ${latest.institution} (${latest.year}).`;
        }

        // Default
        return "I'm not sure about that, but I can tell you about Satyam's skills, projects, or how to contact him!";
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
                        <span>Satyam AI</span>
                    </div>
                    <button onClick={toggleChat} className="text-white/80 hover:text-white">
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
                        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                    <button
                        onClick={handleSend}
                        className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded-md transition-colors"
                        disabled={!input.trim()}
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>

            {/* Trigger Button */}
            <button
                onClick={toggleChat}
                className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300 group"
            >
                <MessageCircle size={28} className={cn("transition-all duration-300", isOpen ? "rotate-90 scale-0 opacity-0 absolute" : "scale-100 opacity-100")} />
                <X size={28} className={cn("transition-all duration-300", isOpen ? "scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0 absolute")} />
            </button>
        </div>
    );
}
