"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
        gsap.from(titleRef.current, {
            scrollTrigger: {
                trigger: titleRef.current,
                start: "top 95%",
                end: "bottom 60%",
                scrub: true,
                toggleActions: "play none none reverse",
            },
            y: 100,
            opacity: 0,
        });

        gsap.from(textRef.current, {
            scrollTrigger: {
                trigger: textRef.current,
                start: "top 95%",
                end: "bottom 70%",
                scrub: true,
            },
            y: 100,
            opacity: 0,
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="about" className="py-20 md:py-32 px-6 max-w-7xl mx-auto">
            <h2 ref={titleRef} className="text-4xl md:text-6xl font-bold mb-16 text-center">
                About <span className="text-purple-500">Me</span>
            </h2>

            <div className="flex flex-col md:flex-row gap-12 items-center justify-center">
                {/* Image Section */}
                <div className="w-full md:w-1/3 relative group">
                    <div className="relative rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl">
                        {/* Placeholder for the professional image */}
                        <div className="aspect-[3/4] bg-zinc-800 relative">
                            <Image
                                src="/assets/satyam.jpeg"
                                alt="Satyam Gupta"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Overlay gradient for professional look */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                        </div>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl opacity-20 blur-xl -z-10 group-hover:opacity-30 transition-opacity duration-500" />
                </div>

                {/* Content Section */}
                <div className="w-full md:w-2/3">
                    <div ref={textRef} className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 p-8 md:p-10 rounded-3xl hover:border-purple-500/30 transition-all duration-500 shadow-xl group">
                        <p className="text-xl text-gray-300 leading-relaxed mb-8">
                            I am a dedicated Full Stack & <span className="text-green-400 font-bold">Mobile Application Developer</span> with expertise in <span className="text-cyan-400 font-bold">React Native</span> and modern web technologies. I specialize in building high-performance mobile apps and responsive websites.
                            <br /><br />
                            I am committed to solving complex technical challenges through clean code and immersive design. With intensive training at <span className="text-purple-400">GVI Centre of Excellence</span> and diverse freelance experience, I deliver robust digital solutions.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-gray-400 mb-8">
                            <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50 hover:border-cyan-500/30 transition-colors">
                                <span className="block text-cyan-400 font-bold mb-1 uppercase tracking-wider text-xs">Email</span>
                                {portfolioData.personal.email}
                            </div>
                            <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50 hover:border-purple-500/30 transition-colors">
                                <span className="block text-purple-400 font-bold mb-1 uppercase tracking-wider text-xs">Phone</span>
                                {portfolioData.personal.phone}
                            </div>
                            <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50 hover:border-green-500/30 transition-colors">
                                <span className="block text-green-400 font-bold mb-1 uppercase tracking-wider text-xs">Location</span>
                                {portfolioData.personal.location}
                            </div>
                            <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50 hover:border-yellow-500/30 transition-colors">
                                <span className="block text-yellow-400 font-bold mb-1 uppercase tracking-wider text-xs">Experience</span>
                                {portfolioData.experience[0].role}
                            </div>
                        </div>

                        <a
                            href={portfolioData.personal.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold rounded-full transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transform hover:-translate-y-1"
                        >
                            Download CV
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
