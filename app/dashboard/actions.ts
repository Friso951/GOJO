"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginDashboard(formData: FormData): Promise<void> {
  const password = formData.get("password")?.toString();

  if (password && password === process.env.DASHBOARD_PASSWORD) {
    cookies().set("gojo_auth", password, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    redirect("/dashboard");
  }
  // Invalid password — redirect back with error param
  redirect("/dashboard?error=1");
}

export async function logoutDashboard(): Promise<void> {
  cookies().delete("gojo_auth");
  redirect("/dashboard");
}
