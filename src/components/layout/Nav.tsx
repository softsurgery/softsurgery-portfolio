import { cn } from "@/lib/utils";
import { useRouter } from "next/router";

interface NavProps {
  className?: string;
  items: { id: string; label: string; icon: string; url: string }[];
}

export const Nav = ({ className, items }: NavProps) => {
  const router = useRouter();
  return (
    <nav
      className={cn("w-64 border-r border-border p-4 min-h-screen", className)}
    >
      <div className="space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => router.push(item.url)}
            className={`w-full text-left p-2 rounded transition-all hover:bg-accent hover:text-accent-foreground hover:glow-text ${
              router.pathname === item.url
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
