"use client";

import Cookies from "js-cookie";
import { useEffect } from "react";
import { redirect } from "next/navigation";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const token = Cookies.get("token");
    if (token) redirect("/dashboard"); 
  }, []);

  return <>{children}</>;
}
