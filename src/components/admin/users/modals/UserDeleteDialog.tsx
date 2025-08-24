import { useDialog } from "@/components/shared/Dialogs";
import { Button } from "@/components/ui/button";

interface UserDeleteDialogProps {
  identifier?: string;
  deleteUser?: () => void;
  reset?: () => void;
  isDeletePending?: boolean;
}

export const useUserDeleteDialog = ({
  identifier,
  deleteUser,
  reset,
  isDeletePending,
}: UserDeleteDialogProps) => {
  const {
    DialogFragment: deleteUserDialog,
    openDialog: openDeleteUserDialog,
    closeDialog: closeDeleteUserDialog,
  } = useDialog({
    title: (
      <div className="leading-normal">
        Delete User <span className="font-light">{identifier}</span> ?
      </div>
    ),
    description: <div>Are you sure you want to delete this user?</div>,
    children: (
      <div>
        <div className="flex gap-2 justify-end">
          <Button
            variant={"destructive"}
            onClick={() => {
              deleteUser?.();
            }}
          >
            Delete
          </Button>
          <Button
            variant={"secondary"}
            onClick={() => {
              closeDeleteUserDialog();
            }}
          >
            Reset
          </Button>
        </div>
      </div>
    ),
    className: "min-w-[300px]",
    onToggle: reset,
  });

  return {
    deleteUserDialog,
    openDeleteUserDialog,
    closeDeleteUserDialog,
  };
};
