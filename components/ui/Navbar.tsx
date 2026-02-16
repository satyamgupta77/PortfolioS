"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef(null);
    const linksRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    /* GSAP animation removed to prevent disappearing issues
    useGSAP(() => {
        gsap.from(navRef.current, {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            delay: 0.5,
        });
    }, { scope: navRef });
    */

    return (
        <nav
            ref={navRef}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center",
                scrolled
                    ? "bg-black/50 backdrop-blur-md border-b border-white/10 py-3"
                    : "bg-transparent py-5"
            )}
        >
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold font-mono tracking-tighter text-white relative group">
                &lt;Satyam /&gt;
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex gap-8 items-center" ref={linksRef}>
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="relative text-sm font-medium text-gray-300 hover:text-white transition-colors group overflow-hidden"
                    >
                        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">
                            {link.name}
                        </span>
                        <span className="absolute left-0 top-0 inline-block transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-cyan-400">
                            {link.name}
                        </span>
                    </Link>
                ))}
            </div>

            {/* Mobile Toggle */}
            <button
                className="md:hidden text-white hover:text-cyan-400 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X /> : <Menu />}
            </button>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden",
                    isOpen ? "translate-x-0 opacity-100 visible" : "translate-x-full opacity-0 invisible"
                )}
            >
                {navLinks.map((link, i) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-2xl font-bold text-white hover:text-cyan-400 transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
}
