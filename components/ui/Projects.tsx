"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
    const containerRef = useRef(null);
    const headingRef = useRef(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    useGSAP(() => {
        gsap.from(headingRef.current, {
            scrollTrigger: {
                trigger: headingRef.current,
                start: "top 95%",
                toggleActions: "play none none reverse",
            },
            y: 100,
            opacity: 0,
            duration: 1.2
        });

        cardRefs.current.forEach((card, index) => {
            if (!card) return;
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 95%",
                    toggleActions: "play none none reverse",
                },
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: index * 0.2
            });
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="work" className="py-20 md:py-32 max-w-7xl mx-auto px-6">
            <h2 ref={headingRef} className="text-4xl md:text-6xl font-bold mb-16 text-right">
                Featured <span className="text-purple-500">Projects</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {portfolioData.projects.map((project, i) => (
                    <div
                        key={project.title}
                        ref={(el) => { cardRefs.current[i] = el }}
                        className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:-translate-y-2"
                    >
                        {/* Image or Placeholder */}
                        <div className="h-64 bg-zinc-800/50 flex items-center justify-center group-hover:bg-zinc-800 transition-colors relative overflow-hidden">
                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            ) : (
                                <>
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <span className="text-4xl font-bold text-zinc-700 group-hover:text-cyan-400/50 transition-colors scale-100 group-hover:scale-110 duration-500">
                                        {project.title.substring(0, 2)}
                                    </span>
                                </>
                            )}
                        </div>

                        <div className="p-8 relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                    {project.title}
                                </h3>
                                <div className="flex gap-3 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                    <Link
                                        href={project.code}
                                        target="_blank"
                                        className="text-zinc-400 hover:text-white transition-colors"
                                    >
                                        <Github size={20} />
                                    </Link>
                                    <Link
                                        href={project.link}
                                        target="_blank"
                                        className="text-zinc-400 hover:text-cyan-400 transition-colors"
                                    >
                                        <ExternalLink size={20} />
                                    </Link>
                                </div>
                            </div>

                            <p className="text-gray-400 mb-6 line-clamp-2 group-hover:text-gray-300 transition-colors">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-xs font-mono px-3 py-1 bg-zinc-800 rounded-full text-cyan-200 group-hover:bg-cyan-900/30 transition-colors">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
