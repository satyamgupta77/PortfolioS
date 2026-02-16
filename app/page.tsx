"use client";

import Hero from "@/components/ui/Hero";
import About from "@/components/ui/About";
import Education from "@/components/ui/Education";
import Experience from "@/components/ui/Experience";
import Skills from "@/components/ui/Skills";
import Projects from "@/components/ui/Projects";
import Contact from "@/components/ui/Contact";
import Footer from "@/components/ui/Footer";
import Chatbot from "@/components/ui/Chatbot";

export default function Home() {
  return (
    <div className="flex flex-col gap-0 w-full overflow-x-hidden">
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  );
}
