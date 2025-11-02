import { db } from "@/lib/db";
import { users, type User } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    return user || null;
  } catch (error) {
    console.error("Error fetching user by email:", error);
    throw new Error("Failed to fetch user");
  }
}

export async function getUserBySessionId(
  sessionId: string
): Promise<User | null> {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.sessionId, sessionId))
    .limit(1);
  return user || null;
}

export async function updateUserSession(
  userId: number,
  sessionId: string | null
): Promise<void> {
  await db
    .update(users)
    .set({ sessionId, updatedAt: new Date() })
    .where(eq(users.id, userId));
}
