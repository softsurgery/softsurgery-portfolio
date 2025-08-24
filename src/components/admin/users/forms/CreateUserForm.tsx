import { FormBuilder } from "@/components/shared/form-builder/FormBuilder";
import { useCreateUserForm } from "./useCreateUserForm";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUserStore } from "../useUserStore";

interface CreateUserFormProps {
  className?: string;
  createUser: () => void;
}

export const CreateUserForm = ({
  className,
  createUser,
}: CreateUserFormProps) => {
  const userStore = useUserStore();
  const { createUserForm } = useCreateUserForm({
    userStore,
  });
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <FormBuilder structure={createUserForm} />
      <div className="flex gap-2 justify-end border-t pt-4">
        <Button onClick={createUser}>
          <Save />
          Save
        </Button>
        <Button variant={"secondary"} onClick={() => {}}>
          Cancel
        </Button>
      </div>
    </div>
  );
};
