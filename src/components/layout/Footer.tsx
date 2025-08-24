import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export const Footer = ({ className }: FooterProps) => {
  return (
    <footer
      className={cn(
        "border-t border-border p-4 text-center text-muted-foreground",
        className
      )}
    >
      <p>
        &gt; Built with passion and lots of coffee | ©
        {new Date().getFullYear()}
      </p>
    </footer>
  );
};
