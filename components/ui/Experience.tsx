"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
    const containerRef = useRef(null);
    const headingRef = useRef(null);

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

        const cards = gsap.utils.toArray<HTMLElement>(".exp-card");

        cards.forEach((card) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none none",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="experience" className="py-20 bg-zinc-900/30">
            <div className="max-w-6xl mx-auto px-6">
                <h2 ref={headingRef} className="text-4xl md:text-6xl font-bold mb-16 text-center">
                    Work <span className="text-purple-500">Experience</span>
                </h2>

                <div className="exp-grid flex flex-col gap-8 relative z-10">
                    {portfolioData.experience.map((exp, index) => (
                        <div
                            key={index}
                            className="exp-card group relative bg-zinc-900/50 backdrop-blur-md border border-zinc-800 p-8 rounded-3xl hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] hover:-translate-y-2 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                                <div className="flex-shrink-0">
                                    <span className="px-4 py-2 bg-purple-950/50 border border-purple-900/50 text-purple-400 text-sm font-mono rounded-full whitespace-nowrap">
                                        {exp.year}
                                    </span>
                                </div>
                                <div className="flex-grow">
                                    <h3 className="text-3xl font-bold text-zinc-100 mb-2 group-hover:text-purple-400 transition-colors duration-300">
                                        {exp.role}
                                    </h3>
                                    <h4 className="text-xl text-gray-300 mb-6 font-medium">
                                        {exp.company}
                                    </h4>
                                    <p className="text-gray-400 leading-relaxed text-lg">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
