import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ContactProps {
  className?: string;
}

export const Contact = ({ className }: ContactProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <h2 className="text-2xl text-primary">&gt; Contact.sh</h2>
      <Card className="p-6 bg-card">
        <div className="space-y-4">
          <p className="text-foreground">
            Ready to collaborate? Let&apos;s build something amazing together.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-secondary">$</span>
              <span className="text-muted-foreground">email:</span>
              <span className="text-primary">dev@example.com</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-secondary">$</span>
              <span className="text-muted-foreground">github:</span>
              <span className="text-primary">github.com/username</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-secondary">$</span>
              <span className="text-muted-foreground">linkedin:</span>
              <span className="text-primary">linkedin.com/in/username</span>
            </div>
          </div>
          <Button className="mt-4 bg-primary text-primary-foreground hover:bg-primary/80">
            &gt; Send Message
          </Button>
        </div>
      </Card>
    </div>
  );
};
