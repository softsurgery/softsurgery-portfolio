"use client";

import React from "react";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/components/Home";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/layout/Header";
import { Nav } from "@/components/layout/Nav";

export default function RetroPortfolio() {
  const [currentSection, setCurrentSection] = React.useState("home");
  const [displayText, setDisplayText] = React.useState("");

  const fullText = "Welcome to my digital realm...";

  React.useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { id: "home", label: "./home", icon: "~" },
    { id: "about", label: "./about", icon: "i" },
    { id: "projects", label: "./projects", icon: "#" },
    { id: "skills", label: "./skills", icon: "*" },
    { id: "articles", label: "./articles", icon: "^" },
    { id: "contact", label: "./contact", icon: "@" },
  ];

  return (
    <div className="flex flex-col flex-1 overflow-hidden min-h-screen max-h-screen bg-background text-foreground font-mono">
      {/* Terminal Header */}
      <Header />
      <div className="flex flex-row flex-1 overflow-hidden">
        <Nav
          items={navItems}
          currentSection={currentSection}
          setCurrentSection={setCurrentSection}
        />
        {/* Main Content */}
        <main className="flex flex-col flex-1 overflow-auto p-8">
          {currentSection === "home" && <Home displayText={displayText} />}

          {currentSection === "about" && <About />}

          {currentSection === "projects" && <Projects />}

          {currentSection === "skills" && <Skills />}

          {currentSection === "contact" && <Contact />}
        </main>
      </div>
      <Footer />
    </div>
  );
}
