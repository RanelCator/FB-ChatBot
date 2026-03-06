import type { ReactNode } from "react";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "@/app/router/router";
import { QueryProvider } from "./query-provider";

type AppProviderProps = {
  children?: ReactNode;
};

export function AppProvider(_props: AppProviderProps) {
  return (
    <QueryProvider>
      <RouterProvider router={router} />
    </QueryProvider>
  );
}