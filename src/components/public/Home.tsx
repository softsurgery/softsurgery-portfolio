import React from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "../ui/button";
import { Code, Coffee, Github, Linkedin, Mail, Zap } from "lucide-react";
import { Card } from "../ui/card";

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

      <div className="flex justify-center gap-4 mb-8">
        <Button
          variant="outline"
          size="sm"
          className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent"
        >
          <Github size={16} className="mr-2" />
          GitHub
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black bg-transparent"
        >
          <Linkedin size={16} className="mr-2" />
          LinkedIn
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black bg-transparent"
        >
          <Mail size={16} className="mr-2" />
          Contact
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Code className="text-purple-400" size={24} />
            <h3 className="text-lg font-semibold text-purple-400">Projects</h3>
          </div>
          <p className="text-3xl font-bold text-purple-400">25+</p>
          <p className="text-sm">Completed projects</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-green-400" size={24} />
            <h3 className="text-lg font-semibold text-green-400">Experience</h3>
          </div>
          <p className="text-3xl font-bold text-green-400">5+</p>
          <p className="text-sm">Years coding</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Coffee className="text-blue-400" size={24} />
            <h3 className="text-lg font-semibold text-blue-400">Coffee</h3>
          </div>
          <p className="text-3xl font-bold text-blue-400">∞</p>
          <p className="text-sm">Cups consumed</p>
        </Card>
      </div>
    </div>
  );
};
