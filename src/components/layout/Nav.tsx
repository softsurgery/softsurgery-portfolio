import { cn } from "@/lib/utils";

interface NavProps {
  className?: string;
  items: { id: string; label: string; icon: string }[];
  currentSection: string;
  setCurrentSection: (section: string) => void;
}

export const Nav = ({
  className,
  currentSection,
  setCurrentSection,
  items,
}: NavProps) => {
  return (
    <nav
      className={cn("w-64 border-r border-border p-4 min-h-screen", className)}
    >
      <div className="space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentSection(item.id)}
            className={`w-full text-left p-2 rounded transition-all hover:bg-accent hover:text-accent-foreground hover:glow-text ${
              currentSection === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground"
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};
