import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "../ui/theme-switcher";
import { useTheme } from "next-themes";
import { useNav } from "./Nav";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface HeaderProps {
  className?: string;
}

export const Header = ({ className }: HeaderProps) => {
  const { theme, setTheme } = useTheme();
  const { open } = useNav();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return (
    <header
      className={cn(
        "border-b border-border p-4 flex justify-between items-center",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <div
          className="flex gap-1 cursor-pointer hover:opacity-80"
          onClick={() => {
            !isDesktop && open();
          }}
        >
          <div className="w-3 h-3 rounded-full bg-destructive"></div>
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <div className="w-3 h-3 rounded-full bg-primary"></div>
        </div>
        <span className="text-muted-foreground">user@portfolio:~$</span>
      </div>
      <ThemeSwitcher
        value={theme as "light" | "dark" | "system"}
        onChange={setTheme}
      />
    </header>
  );
};
