import { setDeepValue } from "@/lib/object.lib";
import { User } from "@/types";
import { UserRole } from "@prisma/client";
import { create } from "zustand";

interface UserStoreData {
  response?: User;
  createDto: Partial<User>;
  updateDto: Partial<User>;
  confirmPassword?: string;
  createDtoErrors: Record<string, any>;
  updateDtoErrors: Record<string, any>;
}

const initialState: UserStoreData = {
  response: undefined,
  createDto: {
    email: "",
    password: "",
    role: UserRole.USER,
  },
  updateDto: {},
  confirmPassword: "",
  createDtoErrors: {},
  updateDtoErrors: {},
};

export interface UserStore extends UserStoreData {
  set: <T>(name: keyof UserStoreData, value: T) => void;
  setNested: <T>(path: string, value: T) => void;
  reset: () => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  ...initialState,
  set: (name, value) => {
    set((state) => ({
      ...state,
      [name]: value,
    }));
  },
  setNested: (path: string, value: unknown) => {
    if (!path.includes(".")) {
      set((state) => ({
        ...state,
        [path]: value,
      }));
      return;
    }

    // Nested path case
    const [rootKey, ...restPath] = path.split(".");
    const nestedPath = restPath.join(".");

    set((state) => {
      const rootValue = state[rootKey as keyof UserStoreData];
      if (typeof rootValue !== "object" || rootValue === null) {
        throw new Error(`Cannot set nested path on non-object: ${rootKey}`);
      }

      const updatedRoot = setDeepValue(
        { ...(rootValue as object) },
        nestedPath,
        value
      );

      return {
        ...state,
        [rootKey]: updatedRoot,
      };
    });
  },

  reset: () => {
    set({ ...initialState });
  },
}));
