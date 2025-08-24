import { api } from "@/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import { useUserCreateDialog } from "./modals/UserCreateSheet";
import { toast } from "sonner";
import { ServerErrorResponse } from "@/types";
import { useUserStore } from "./useUserStore";
import { user } from "@/api/user";
import { useUserDeleteDialog } from "./modals/UserDeleteDialog";

interface UserPortalProps {
  className?: string;
}

export const UserPortal = ({ className }: UserPortalProps) => {
  const userStore = useUserStore();
  const { data: usersResp, refetch: refetchUsers } = useQuery({
    queryKey: ["users"],
    queryFn: api.user.findAll,
  });

  const users = React.useMemo(() => {
    return usersResp || [];
  }, [usersResp]);

  const { mutate: createUser, isPending: isCreatePending } = useMutation({
    mutationFn: async () => api.user.create(userStore.createDto),
    onSuccess: (data) => {
      refetchUsers();
      userStore.reset();
      closeCreateUserDialog();
      toast.success("User created successfully");
    },
    onError: (error: ServerErrorResponse) => {
      toast.error(error.response?.data?.error);
    },
  });

  const { mutate: deleteUser, isPending: isDeletePending } = useMutation({
    mutationFn: async () => api.user.remove(userStore.response?.id),
    onSuccess: (data) => {
      refetchUsers();
      userStore.reset();
      closeDeleteUserDialog();
      toast.success("User deleted successfully");
    },
    onError: (error: ServerErrorResponse) => {
      toast.error(error.response?.data?.error);
    },
  });

  const handleCreateUser = () => {
    createUser();
  };

  const { createUserDialog, openCreateUserDialog, closeCreateUserDialog } =
    useUserCreateDialog({
      createUser: handleCreateUser,
      isCreatePending,
      resetUser: userStore.reset,
    });

  const { deleteUserDialog, openDeleteUserDialog, closeDeleteUserDialog } =
    useUserDeleteDialog({
      userFullname: userStore.response?.email,
      deleteUser,
      isDeletePending,
      reset: userStore.reset,
    });

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl text-primary">&gt; User Management</h2>
        <Button
          className="bg-primary text-primary-foreground hover:bg-primary/80"
          onClick={openCreateUserDialog}
        >
          + Add User
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between p-4 bg-card rounded hover:border-primary/40 transition-all"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-4">
                <span className="text-primary font-bold">{user.email}</span>
                <Badge variant={"outline"}>{user.role}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                URL:{" "}
                <a
                  href={`${window.location.origin}/${user.id}`}
                  className="text-primary"
                >
                  {`${window.location.origin}/${user.id}`}
                </a>
              </p>
              <p className="text-sm text-muted-foreground">
                Description:{" "}
                {user.description ? (
                  <span>{user.description}</span>
                ) : (
                  <span className="text-muted-foreground">No description</span>
                )}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="default">Edit</Button>
              <Button
                variant="destructive"
                onClick={() => {
                  userStore.setNested("response", user);
                  openDeleteUserDialog();
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
      {createUserDialog}
      {deleteUserDialog}
    </div>
  );
};
