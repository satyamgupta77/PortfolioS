"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
    const scrollToTop = () => {
        const homeSection = document.getElementById("home");
        if (homeSection) {
            homeSection.scrollIntoView({ behavior: "smooth" });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <footer className="bg-black border-t border-zinc-900 pt-20 pb-10 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold font-mono tracking-tighter text-white mb-6 inline-block">
                            &lt;Satyam /&gt;
                        </Link>
                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            Full Stack Developer building web platforms with Next.js and Node.js, and mobile apps with React Native.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Quick Links</h3>
                        <div className="flex flex-col gap-4">
                            <Link href="#about" className="text-gray-400 hover:text-cyan-400 transition-colors">About</Link>
                            <Link href="#work" className="text-gray-400 hover:text-cyan-400 transition-colors">Work</Link>
                            <Link href="#skills" className="text-gray-400 hover:text-cyan-400 transition-colors">Skills</Link>
                            <Link href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">Contact</Link>
                        </div>
                    </div>

                    {/* Socials */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Connect</h3>
                        <div className="flex gap-4">
                            <Link href={portfolioData.socials.github} target="_blank" aria-label="GitHub" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all">
                                <Github size={20} />
                            </Link>
                            <Link href={portfolioData.socials.linkedin} target="_blank" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-gray-400 hover:bg-[#0077b5] hover:text-white transition-all">
                                <Linkedin size={20} />
                            </Link>
                            <Link href={`mailto:${portfolioData.personal.email}`} aria-label="Email" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-gray-400 hover:bg-red-500 hover:text-white transition-all">
                                <Mail size={20} />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Satyam Gupta. All rights reserved.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="group flex items-center gap-2 text-sm text-gray-500 hover:text-cyan-400 transition-colors"
                    >
                        Back to Top
                        <span className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
                            <ArrowUp size={14} />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}
