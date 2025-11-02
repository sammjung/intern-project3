import { cookies } from "next/headers"
import { getUserBySessionId } from "../models/users"

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("sessionId")?.value

  if (!sessionId) {
    return null
  }

  return getUserBySessionId(sessionId)
}

export async function requireAuth() {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error("Unauthorized")
  }

  return user
}
