import {
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  PasswordFieldProps,
} from "@/components/shared/form-builder/types";
import { UserStore } from "../useUserStore";

interface useCreateUserFormProps {
  userStore: UserStore;
}

export const useCreateUserForm = ({ userStore }: useCreateUserFormProps) => {
  const emailField: Field<EmailFieldProps> = {
    id: "email",
    label: "Email",
    variant: FieldVariant.EMAIL,
    required: true,
    placeholder: "Enter your email",
    description: "Please enter your email",
    props: {
      value: userStore.createDto.email,
      onChange: (e: string) => userStore.setNested("createDto.email", e),
    },
  };

  const passwordField: Field<PasswordFieldProps> = {
    id: "password",
    label: "Password",
    variant: FieldVariant.PASSWORD,
    required: true,
    placeholder: "Enter your password",
    description: "Please enter your password",
    props: {
      value: userStore.createDto.password,
      onChange: (e: string) => userStore.setNested("createDto.password", e),
    },
  };

  const confirmPasswordField: Field<PasswordFieldProps> = {
    id: "confirm-password",
    label: "Confirm Password",
    variant: FieldVariant.PASSWORD,
    required: true,
    placeholder: "Confirm your password",
    description: "Please confirm your password",
    props: {
      value: userStore.confirmPassword,
      onChange: (e: string) => userStore.setNested("confirmPassword", e),
    },
  };

  const createUserForm: FormStructure = {
    title: "Create User",
    fieldsets: [
      {
        title: "Personal Information",
        description: "Please fill out the following information",
        rows: [
          {
            fields: [emailField],
          },
          {
            fields: [passwordField],
          },
          {
            fields: [confirmPasswordField],
          },
        ],
      },
    ],
  };

  return {
    createUserForm,
  };
};
