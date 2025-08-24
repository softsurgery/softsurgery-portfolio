import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface ProjectsProps {
  className?: string;
}

const projects = [
  {
    id: 1,
    title: "Terminal Chat App",
    description: "Real-time messaging with ASCII art",
    tech: ["Node.js", "Socket.io", "ASCII"],
    status: "ACTIVE",
  },
  {
    id: 2,
    title: "Pixel Art Generator",
    description: "Convert images to retro pixel art",
    tech: ["Canvas API", "JavaScript", "CSS"],
    status: "COMPLETE",
  },
  {
    id: 3,
    title: "Code Matrix Visualizer",
    description: "Matrix-style code rain animation",
    tech: ["WebGL", "Three.js", "Shaders"],
    status: "BETA",
  },
];

export const Projects = ({ className }: ProjectsProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <h2 className="text-2xl text-primary">&gt; Projects.dir</h2>
      <div className="grid gap-4">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="p-6 bg-card hover:bg-accent/10 transition-all hover:border-primary/40"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-lg text-primary">{project.title}</h3>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    project.status === "ACTIVE"
                      ? "bg-primary text-primary-foreground"
                      : project.status === "COMPLETE"
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <p className="text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-border px-2 py-1 rounded text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
