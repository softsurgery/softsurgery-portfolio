import React from "react";
import { AppProps } from "next/app";
import { useRouter } from "next/router";
import { Layout } from "./layout/Layout";
import { AdminLayout } from "./layout/AdminLayout";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { Spinner } from "./shared/Spinner";
import { useAuthPersistStore } from "@/hooks/useAuthPersistStore";

interface ApplicationProps {
  className?: string;
  Component: AppProps["Component"];
  pageProps: AppProps["pageProps"];
}

function Application({ className, Component, pageProps }: ApplicationProps) {
  const router = useRouter();
  const authPersistStore = useAuthPersistStore();

  const content =
    router.pathname === "/auth" ? (
      <Component {...pageProps} />
    ) : authPersistStore.isAuthenticated &&
      router.pathname.includes("/admin") ? (
      <AdminLayout>
        <Component {...pageProps} />
      </AdminLayout>
    ) : (
      <Layout>
        <Component {...pageProps} />
      </Layout>
    );
  if (!authPersistStore.isReady) return <Spinner className="h-screen" />;
  return (
    <div
      className={cn(
        `flex flex-col flex-1 overflow-hidden min-h-screen max-h-screen`,
        className
      )}
    >
      {content}
      <Toaster className="m-5" />
    </div>
  );
}

export default Application;
