"use client";

import { useEffect } from "react";
import Cookies from "js-cookie";
import { redirect } from "next/navigation";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) redirect("/login");
  }, []);

  return <>{children}</>;
}
