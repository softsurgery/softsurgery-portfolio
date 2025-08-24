"use client";

import { Nav } from "@/components/layout/Nav";
import { Header } from "@/components/layout/Header";
import { cn } from "@/lib/utils";
import React from "react";
import { SubFooter, SubFooterContext } from "./SubFooter";

interface AdminLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const AdminLayout = ({ children, className }: AdminLayoutProps) => {
  const navItems = [
    { id: "dashboard", label: "./dashboard", icon: "◉", url: "/admin" },
    { id: "users", label: "./users", icon: "👤", url: "/admin/users" },
    { id: "projects", label: "./projects", icon: "📁", url: "/admin/projects" },
    { id: "logs", label: "./logs", icon: "📋", url: "/admin/logs" },
    { id: "settings", label: "./settings", icon: "⚙", url: "/admin/settings" },
  ];

  const [content, setContent] = React.useState<React.ReactNode>(null);
  const footerContext = {
    content,
    setContent,
    clearContent: () => {
      setContent?.(null);
    },
  };

  return (
    <SubFooterContext.Provider value={footerContext}>
      <div
        className={cn(
          "flex flex-col flex-1 overflow-hidden min-h-screen max-h-screen bg-background text-foreground font-mono",
          className
        )}
      >
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Nav items={navItems} />
          <main className="flex flex-col flex-1 overflow-auto p-8 container mx-auto">
            {children}
            {content && <SubFooter />}
          </main>
        </div>
      </div>
    </SubFooterContext.Provider>
  );
};
