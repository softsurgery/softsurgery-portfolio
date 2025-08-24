import { cn } from "@/lib/utils";
import { ModeToggle } from "../shared/ModeToggle";

interface HeaderProps {
  className?: string;
}

export const Header = ({ className }: HeaderProps) => {
  return (
    <header
      className={cn(
        "border-b border-border p-4 flex justify-between items-center",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-destructive"></div>
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <div className="w-3 h-3 rounded-full bg-primary"></div>
        </div>
        <span className="text-muted-foreground">user@portfolio:~$</span>
      </div>
      <ModeToggle />
    </header>
  );
};
