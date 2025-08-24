import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import React from "react";

interface HomeProps {
  className?: string;
}

export const Home = ({ className }: HomeProps) => {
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

  return (
    <div className={cn("space-y-8", className)}>
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary glow-text">
          {displayText}
          <span className="cursor-blink">|</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          &gt; Full Stack Developer | Code Architect | Digital Craftsman
        </p>
      </div>

      <Card className="p-6 bg-card border-primary/20">
        <div className="space-y-4">
          <h2 className="text-xl text-primary">&gt; System Status</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              Status: <span className="text-primary">ONLINE</span>
            </div>
            <div>
              Uptime: <span className="text-secondary">99.9%</span>
            </div>
            <div>
              Projects: <span className="text-primary">42</span>
            </div>
            <div>
              Coffee: <span className="text-secondary">∞</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
