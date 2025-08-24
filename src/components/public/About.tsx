import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface AboutProps {
  className?: string;
}

export const About = ({ className }: AboutProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <h2 className="text-2xl text-primary">&gt; About.exe</h2>
      <Card className="p-6 bg-card">
        <div className="space-y-4">
          <p className="text-foreground leading-relaxed">
            Hello, I&apos;m a passionate developer who lives and breathes code.
            My journey started with a simple &quot;Hello, World!&quot; and
            crafting digital experiences that push boundaries.
          </p>
          <p className="text-muted-foreground">
            When I&apos;m not debugging at 3 AM, you&apos;ll find me exploring
            new technologies, contributing to open source, or building something
            that doesn&apos;t exist yet.
          </p>
          <div className="border-l-2 border-primary pl-4">
            <p className="text-primary italic">
              &quot;Code is poetry written in logic.&quot;
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
