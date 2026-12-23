import { ReactNode } from "react";

// Smooth scrolling is handled in globals.css with `scroll-behavior: smooth`.
export default function SmoothScroll({ children }: { children: ReactNode }) {
    return <>{children}</>;
}
