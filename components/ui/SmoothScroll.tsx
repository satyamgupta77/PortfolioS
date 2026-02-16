"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

// Lenis disabled temporarily to fix scroll issues
export default function SmoothScroll({ children }: { children: ReactNode }) {
    /* 
    // Lenis implementation commented out
    useEffect(() => {
        const lenis = new Lenis(...);
        ...
    }, []);
    */
    return <>{children}</>;
}
