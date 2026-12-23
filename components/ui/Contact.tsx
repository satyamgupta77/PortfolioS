"use client";

import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const containerRef = useRef(null);
    const formRef = useRef(null);
    const infoRef = useRef(null);

    useGSAP(() => {
        gsap.from(infoRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 95%",
                toggleActions: "play none none reverse",
            },
            x: -50,
            opacity: 0,
            duration: 1.5
        });

        gsap.from(formRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 95%",
                toggleActions: "play none none reverse",
            },
            x: 50,
            opacity: 0,
            duration: 1.5,
            delay: 0.2
        });

    }, { scope: containerRef });

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) return;

        const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
        const body = encodeURIComponent(`${formData.message}

Name: ${formData.name}
Email: ${formData.email}`);
        const mailtoLink = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;

        window.location.href = mailtoLink;
    };

    return (
        <section ref={containerRef} id="contact" className="py-20 md:py-32 max-w-7xl mx-auto px-6 overflow-hidden relative z-[50]">
            <div className="flex flex-col md:flex-row gap-16">
                {/* Contact Info */}
                <div ref={infoRef} className="w-full md:w-1/2 relative z-20">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8">
                        Get in <span className="text-cyan-400">Touch</span>
                    </h2>
                    <p className="text-gray-400 mb-12 text-lg">
                        Whether you have a project in mind or simply want to connect, I am always open to discussing new opportunities, creative ideas, and how I can contribute to your vision.
                    </p>

                    <div className="space-y-6">
                        <a href={`mailto:${portfolioData.personal.email}`} className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                                <Mail />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{portfolioData.personal.email}</p>
                            </div>
                        </a>

                        <a href={`tel:${portfolioData.personal.phone}`} className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                                <Phone />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Phone</p>
                                <p className="font-medium">{portfolioData.personal.phone}</p>
                            </div>
                        </a>

                        <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-cyan-400">
                                <MapPin />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Location</p>
                                <p className="font-medium">{portfolioData.personal.location}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div ref={formRef} className="w-full md:w-1/2 relative z-20">
                    <form className="flex flex-col gap-6 bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 backdrop-blur-sm" onSubmit={handleSendMessage}>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="contact-name" className="text-sm font-medium text-gray-400">Name</label>
                            <input
                                type="text"
                                id="contact-name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="contact-email" className="text-sm font-medium text-gray-400">Email</label>
                            <input
                                type="email"
                                id="contact-email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="contact-message" className="text-sm font-medium text-gray-400">Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={4}
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="How can I help you?"
                                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="mt-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-4 rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer relative z-50"
                        >
                            Send Message <Send size={18} />
                        </button>
                        <p className="text-sm text-gray-500 text-center">Send opens your email app with this message filled in.</p>
                    </form>
                </div>
            </div>
        </section>
    );
}
