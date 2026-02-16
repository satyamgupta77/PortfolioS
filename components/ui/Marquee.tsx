"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/utils/cn";

interface MarqueeProps {
    items: string[];
    direction?: "left" | "right";
    speed?: number;
}

export default function Marquee({ items, direction = "left", speed = 20 }: MarqueeProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!innerRef.current) return;

        const content = innerRef.current;
        // Clone content for seamless loop
        const clone = content.cloneNode(true) as HTMLDivElement;
        containerRef.current?.appendChild(clone);

        const totalWidth = content.offsetWidth;

        gsap.to(Array.from(containerRef.current?.children || []), {
            x: direction === "left" ? -totalWidth : totalWidth,
            duration: speed,
            ease: "none",
            repeat: -1,
            modifiers: {
                x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth)
            }
        });

    }, { scope: containerRef });

    return (
        <div className="w-full overflow-hidden whitespace-nowrap" ref={containerRef}>
            <div ref={innerRef} className="inline-block">
                {items.map((item, i) => (
                    <span
                        key={i}
                        className="inline-block mx-8 text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white opacity-50 hover:opacity-100 transition-opacity uppercase font-mono"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}
