import * as React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "./avatar";
import { cn } from "@/lib/utils";

interface AvatarData {
  src?: string;
  fallback?: string;
  alt?: string;
}

interface AvatarGroupProps {
  className?: string;
  avatars: AvatarData[];
  size?: number;
  overlap?: number;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  className,
  avatars,
  size = 40,
  overlap = 12,
}) => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <div className={cn("flex items-center", className)}>
      {avatars.map((avatar, index) => {
        const isHovered = hoveredIndex === index;

        return (
          <div
            key={index}
            className="relative"
            style={{
              marginLeft: index === 0 ? 0 : -overlap,
              zIndex: isHovered ? 100 : avatars.length - index,
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Avatar
              className={cn(
                "transition-transform duration-300 cursor-pointer border-2",
                isHovered && "scale-110"
              )}
              style={{ width: size, height: size }}
            >
              {avatar.src ? (
                <AvatarImage src={avatar.src} alt={avatar.alt || "Avatar"} />
              ) : (
                <AvatarFallback>{avatar.fallback || "?"}</AvatarFallback>
              )}
            </Avatar>
          </div>
        );
      })}
    </div>
  );
};
