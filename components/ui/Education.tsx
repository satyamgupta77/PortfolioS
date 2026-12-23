"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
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

        const items = gsap.utils.toArray<HTMLElement>(".edu-item");
        items.forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 95%",
                    toggleActions: "play none none reverse",
                },
                x: i % 2 === 0 ? -100 : 100,
                opacity: 0,
                duration: 1.2,
                delay: i * 0.2
            });
        });

    }, { scope: containerRef });

    // Filter for BCA and MCA only
    const educationList = portfolioData.education.filter(
        edu => edu.degree.includes("BCA") || edu.degree.includes("MCA")
    );

    return (
        <section ref={containerRef} id="education" className="py-20 max-w-5xl mx-auto px-6">
            <h2 ref={headingRef} className="text-4xl md:text-6xl font-bold mb-16 text-center">
                My <span className="text-cyan-400">Education</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                {educationList.map((edu, index) => (
                    <div
                        key={index}
                        className="edu-item group relative bg-zinc-900/50 backdrop-blur-md border border-zinc-800 p-8 rounded-3xl hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:-translate-y-2 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-6">
                                <span className="px-4 py-1 bg-cyan-950/50 border border-cyan-900/50 text-cyan-400 text-sm font-mono rounded-full">
                                    {edu.year}
                                </span>
                                <span className="flex items-center gap-2 px-3 py-1 bg-green-950/30 border border-green-900/30 text-green-400 text-xs font-bold uppercase tracking-wider rounded-full">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    {edu.status}
                                </span>
                            </div>

                            <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-500 transition-all">
                                {edu.degree}
                            </h3>

                            <p className="text-gray-400 text-lg mb-8 flex-grow">
                                {edu.institution}
                            </p>

                            <div className="pt-6 border-t border-zinc-800 flex justify-between items-center group-hover:border-zinc-700 transition-colors">
                                <span className="text-gray-500 text-sm font-medium uppercase tracking-widest">
                                    Result
                                </span>
                                <span className="text-2xl font-bold text-white font-mono">
                                    {edu.grade}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
