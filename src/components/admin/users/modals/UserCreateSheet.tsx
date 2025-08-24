import { useDialog } from "@/components/shared/Dialogs";
import { User } from "lucide-react";
import { CreateUserForm } from "../forms/CreateUserForm";

interface UserCreateDialog {
  createUser: () => void;
  isCreatePending?: boolean;
  resetUser?: () => void;
}

export const useUserCreateDialog = ({
  createUser,
  isCreatePending,
  resetUser,
}: UserCreateDialog) => {
  const {
    DialogFragment: createUserDialog,
    openDialog: openCreateUserDialog,
    closeDialog: closeCreateUserDialog,
  } = useDialog({
    title: (
      <div className="flex items-center gap-2">
        <User /> New User
      </div>
    ),
    description: "Create a new user",
    children: <CreateUserForm className="my-4" createUser={createUser} />,
    className: "min-w-[300px] flex flex-col flex-1 overflow-hidden",
    onToggle: () => {
      resetUser?.();
    },
  });

  return {
    createUserDialog,
    openCreateUserDialog,
    closeCreateUserDialog,
  };
};
