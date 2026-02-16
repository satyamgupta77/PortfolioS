"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    const containerRef = useRef(null);
    const firstNameRef = useRef(null);
    const lastNameRef = useRef(null);
    const subTextRef = useRef(null);
    const buttonsRef = useRef(null);

    const [titleIndex, setTitleIndex] = useState(0);
    const titles = ["Full Stack Developer", "Mobile Application Developer"];

    useEffect(() => {
        const interval = setInterval(() => {
            setTitleIndex((prev) => (prev + 1) % titles.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from([firstNameRef.current, lastNameRef.current], {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out",
            stagger: 0.2,
        })
            .from(subTextRef.current, {
                y: 20,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            }, "-=1")
            .from(buttonsRef.current, {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.7)",
            }, "-=0.5");

        // Background animation loop
        gsap.to(".hero-glow", {
            scale: 1.5,
            opacity: 0.4,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
                amount: 1,
                from: "random"
            }
        });

    }, { scope: containerRef });

    return (
        <section
            ref={containerRef}
            className="relative h-screen flex flex-col justify-center items-center overflow-hidden pt-20"
            id="home"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <div className="hero-glow absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]" />
                <div className="hero-glow absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />
                <div className="hero-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px]" />

            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                <div className="h-[32px] mb-6 flex items-center justify-center overflow-hidden">
                    <h2
                        ref={subTextRef}
                        key={titles[titleIndex]}
                        className={`text-xl md:text-2xl font-light tracking-widest uppercase animate-fade-in ${titleIndex === 0 ? "text-cyan-400" : "text-green-400"}`}
                    >
                        {titles[titleIndex]}
                    </h2>
                </div>
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-8 bg-transparent">
                    <div className="overflow-hidden">
                        <span ref={firstNameRef} className="inline-block text-white">SATYAM</span>
                    </div>
                    <div className="overflow-hidden">
                        <span ref={lastNameRef} className="inline-block text-gray-400">GUPTA</span>
                    </div>
                </h1>

                <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                    Crafting exceptional digital experiences that converge <span className="text-white">innovation</span> with <span className="text-white">performance</span>.
                    Specializing in next-generation web technologies and immersive user interfaces.
                </p>

                <div ref={buttonsRef} className="flex flex-col md:flex-row gap-6 justify-center items-center">
                    <Link
                        href="#work"
                        className="px-8 py-4 bg-white text-black font-bold rounded-full transition-all hover:scale-105 hover:bg-cyan-50 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    >
                        View Portfolio
                    </Link>
                    <Link
                        href="#contact"
                        className="px-8 py-4 border border-white/20 hover:border-white/50 bg-white/5 backdrop-blur-sm rounded-full font-medium transition-all hover:bg-white/10"
                    >
                        Contact
                    </Link>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                <ArrowDown className="w-6 h-6" />
            </div>
        </section>
    );
}
