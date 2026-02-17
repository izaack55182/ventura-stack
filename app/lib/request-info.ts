// app/utils/request-info.ts
import { useRouteLoaderData } from "react-router";
import type { loader as rootLoader } from "@/root";

export function useRequestInfo() {
  const data = useRouteLoaderData("root") as { requestInfo: any }; // Ajusta el tipado según tu root
  return data.requestInfo;
}

export function useOptionalRequestInfo() {
  const data = useRouteLoaderData("root") as { requestInfo: any } | undefined;
  return data?.requestInfo;
}