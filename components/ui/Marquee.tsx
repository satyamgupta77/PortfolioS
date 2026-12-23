"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface MarqueeProps {
    items: string[];
    direction?: "left" | "right";
    speed?: number;
}

export default function Marquee({ items, direction = "left", speed = 20 }: MarqueeProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) return;

        // The list is printed twice, so moving by exactly one list length loops without a gap.
        gsap.fromTo(
            ".marquee-list",
            { xPercent: direction === "left" ? 0 : -100 },
            {
                xPercent: direction === "left" ? -100 : 0,
                duration: speed,
                ease: "none",
                repeat: -1,
            }
        );
    }, { scope: containerRef });

    return (
        <div className="w-full overflow-hidden whitespace-nowrap flex" ref={containerRef}>
            {[0, 1].map((copy) => (
                <div key={copy} className="marquee-list shrink-0" aria-hidden={copy === 1}>
                    {items.map((item) => (
                        <span
                            key={item}
                            className="inline-block mx-8 text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white opacity-50 hover:opacity-100 transition-opacity uppercase font-mono"
                        >
                            {item}
                        </span>
                    ))}
                </div>
            ))}
        </div>
    );
}
