"use client";

import { useState, useEffect } from "react";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/components/Home";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/layout/Header";

export default function RetroPortfolio() {
  const [currentSection, setCurrentSection] = useState("home");
  const [displayText, setDisplayText] = useState("");

  const fullText = "Welcome to my digital realm...";

  useEffect(() => {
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

  return (
    <div className="flex flex-col flex-1 overflow-hidden min-h-screen max-h-screen bg-background text-foreground font-mono">
      {/* Terminal Header */}
      <Header />
      <div className="flex flex-row flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <nav className="w-64 border-r border-border p-4 min-h-screen">
          <div className="space-y-2">
            {[
              { id: "home", label: "./home", icon: "~" },
              { id: "about", label: "./about", icon: "i" },
              { id: "projects", label: "./projects", icon: "#" },
              { id: "skills", label: "./skills", icon: "*" },
              { id: "articles", label: "./articles", icon: "^" },
              { id: "contact", label: "./contact", icon: "@" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`w-full text-left p-2 rounded transition-all hover:bg-accent hover:text-accent-foreground hover:glow-text ${
                  currentSection === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </nav>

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
