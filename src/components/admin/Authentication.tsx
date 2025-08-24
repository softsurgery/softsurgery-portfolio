import { GalleryVerticalEnd } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import React from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/api";
import { ServerErrorResponse } from "@/types";
import { useRouter } from "next/router";
import { useAuthPersistStore } from "@/hooks/useAuthPersistStore";

interface SuccessResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
  };
}

interface AuthenticationProps {
  className?: string;
}

export const Authentication = ({ className }: AuthenticationProps) => {
  const router = useRouter();
  const authPersistStore = useAuthPersistStore();
  const [payload, setPayload] = React.useState({
    email: "",
    password: "",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async () => api.auth.access(payload),
    onSuccess: (data: SuccessResponse) => {
      router.push("admin");
      authPersistStore.setAuthenticated(true);
      authPersistStore.setAccessToken(data.accessToken);
      authPersistStore.setRefreshToken(data.refreshToken);
      toast.success("Welcome back");
    },
    onError: (error: ServerErrorResponse) => {
      toast.error(error.response?.data?.error);
    },
  });

  const handleSubmit = async () => {
    if (payload.email === "" || payload.password === "") {
      toast.error("Please enter both your email and password");
      return;
    }
    mutate();
  };

  return (
    <div
      className={`bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 ${className}`}
    >
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Softsurgery Portfolio
        </a>
        <div className={cn("flex flex-col gap-6", className)}>
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Welcome back</CardTitle>
              <CardDescription>
                Get authorized to access the admin panel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={payload.email}
                    onChange={(e) =>
                      setPayload({ ...payload, email: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={payload.password}
                    onChange={(e) =>
                      setPayload({ ...payload, password: e.target.value })
                    }
                  />
                </div>
                <Button className="w-full" onClick={handleSubmit}>
                  Enter
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
