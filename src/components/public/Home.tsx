import React from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
      <Avatar className="w-32 h-32 rounded-full mx-auto">
        <AvatarImage src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary glow-text">
          {displayText}
          <span className="cursor-blink">|</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          &gt; Full Stack Developer | Code Architect | Digital Craftsman
        </p>
      </div>
    </div>
  );
};
