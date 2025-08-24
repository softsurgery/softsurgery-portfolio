import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface SkillsProps {
  className?: string;
}

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "C++",
  "Assembly",
  "UNIX",
  "Git",
  "Docker",
];

export const Skills = ({ className }: SkillsProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <h2 className="text-2xl text-primary">&gt; Skills.json</h2>
      <Card className="p-6 bg-card">
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="p-3 bg-muted rounded text-center hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {skill}
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-border/20 rounded">
            <h3 className="text-primary mb-2">&gt; Current Focus</h3>
            <p className="text-muted-foreground">
              Exploring AI/ML integration, WebAssembly optimization, and
              building the next generation of web experiences.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
