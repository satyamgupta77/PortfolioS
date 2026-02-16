"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import Marquee from "./Marquee";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
    const containerRef = useRef(null);
    const headingRef = useRef(null);
    const skillRefs = useRef<(HTMLDivElement | null)[]>([]);

    useGSAP(() => {
        gsap.from(headingRef.current, {
            scrollTrigger: {
                trigger: headingRef.current,
                start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 1
        });

        if (!containerRef.current) return;
        const container = containerRef.current as HTMLElement;
        const marquees = container.querySelectorAll('.marquee-container');

        gsap.from(marquees, {
            scrollTrigger: {
                trigger: container,
                start: "top 95%",
                toggleActions: "play none none reverse",
            },
            y: 100,
            opacity: 0,
            duration: 1.5,
            stagger: 0.2,
            ease: "power3.out"
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="skills" className="py-20 bg-zinc-900/50 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-6">
                <h2 ref={headingRef} className="text-4xl md:text-6xl font-bold mb-16 text-center">
                    Skills & <span className="text-cyan-400">Arsenals</span>
                </h2>

                <div className="flex flex-col gap-10">
                    <div className="marquee-container">
                        <Marquee items={portfolioData.skills.map(s => s.name)} direction="left" speed={25} />
                    </div>
                    <div className="marquee-container">
                        <Marquee items={portfolioData.skills.map(s => s.name)} direction="right" speed={30} />
                    </div>
                </div>
            </div>
        </section>
    );
}
