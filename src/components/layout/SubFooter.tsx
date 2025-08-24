import React from "react";
import { cn } from "@/lib/utils";

interface SubFooterContextProps {
  content: React.ReactNode;
  setContent: (routes: React.ReactNode) => void;
  clearContent: () => void;
}

export const SubFooterContext = React.createContext<
  Partial<SubFooterContextProps>
>({});

export const useSubFooter = () => React.useContext(SubFooterContext);

interface FooterProps {
  className?: string;
}

export const SubFooter = ({ className }: FooterProps) => {
  const { content } = useSubFooter();
  return (
    <footer
      className={cn("flex flex-col gap-2 text-xs lg:text-sm w-full", className)}
    >
      {content}
    </footer>
  );
};
