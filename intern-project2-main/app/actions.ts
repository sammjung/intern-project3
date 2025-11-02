"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { getUserBySessionId, updateUserSession } from "@/lib/models/users"

export async function logout() {
  const jar = await cookies()
  const sessionId = jar.get("sessionId")?.value

  if (sessionId) {
    const user = await getUserBySessionId(sessionId)
    if (user) {
      await updateUserSession(user.id, null)
    }

    jar.delete("sessionId")
  }

  redirect("/login")
}
