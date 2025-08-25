"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/router";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

import { createContext, useContext, useState, ReactNode } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface NavContextProps {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const NavContext = createContext<NavContextProps | undefined>(undefined);

export const NavProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <NavContext.Provider value={{ isOpen, open, close, toggle }}>
      {children}
    </NavContext.Provider>
  );
};

export const useNav = () => {
  const context = useContext(NavContext);
  if (!context) {
    throw new Error("useNav must be used within a NavProvider");
  }
  return context;
};

interface NavProps {
  className?: string;
  items: { id: string; label: string; icon: React.ReactNode; url: string }[];
}

export const Nav = ({ className, items }: NavProps) => {
  const router = useRouter();
  const { isOpen, open, close, toggle } = useNav();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <>
      {/* Mobile Sheet Trigger */}
      <Sheet open={isOpen} onOpenChange={toggle}>
        <SheetTrigger asChild></SheetTrigger>

        <SheetContent side="left" className="w-64 p-4">
          <SheetHeader>
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <div className="space-y-2 mt-4">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  router.push(item.url);
                  close();
                }}
                className={cn(
                  "w-full text-left p-2 rounded transition-all hover:bg-accent hover:text-accent-foreground hover:glow-text",
                  router.pathname === item.url
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                )}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <nav
        className={cn(
          "w-64 border-r border-border p-4 min-h-screen flex-col",
          !isDesktop ? "hidden" : "flex",
          className
        )}
      >
        <div className="space-y-2">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.url)}
              className={cn(
                "w-full text-left p-2 rounded transition-all hover:bg-accent hover:text-accent-foreground hover:glow-text",
                router.pathname === item.url
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              )}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};
