"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import crypto from "crypto";

import { getUserByEmail, updateUserSession } from "@/lib/models/users";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export type ActionData = { message?: string };

export async function login(_: ActionData, formData: FormData) {
  const email = (formData.get("email") as string | null)?.trim() ?? "";
  const password = (formData.get("password") as string | null) ?? "";

  if (!isValidEmail(email))
    return { message: "Please enter a valid email address." };
  if (!password) return { message: "Please enter your password." };

  const user = await getUserByEmail(email);
  if (!user?.passwordHash) return { message: "Invalid email or password." };

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return { message: "Invalid email or password." };

  const sessionId = crypto.randomUUID();
  await updateUserSession(user.id, sessionId);

  (await cookies()).set("sessionId", sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  redirect("/challenges");
}
