import { api } from "@/api";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";

interface UserManagerProps {
  className?: string;
  id: string;
}

export const UserManager = ({ className, id }: UserManagerProps) => {
  const { data: user, refetch: refetchUser } = useQuery({
    queryKey: ["user", id],
    queryFn: () => api.user.findById(id),
  });
  return <div className={cn(className)}>{JSON.stringify(user)}</div>;
};
