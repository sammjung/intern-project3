import { db } from "@/lib/db"
import { type Challenge, challenges, type NewChallenge } from "@/lib/db/schema"
import { desc, eq, and } from "drizzle-orm"

export async function getChallenges(userId: number): Promise<Challenge[]> {
  try {
    return await db
      .select()
      .from(challenges)
      .where(eq(challenges.userId, userId))
      .orderBy(desc(challenges.createdAt))
  } catch (error) {
    console.error("Error fetching challenges:", error)
    throw new Error("Failed to fetch challenges")
  }
}

export async function getChallenge(id: number): Promise<Challenge | null> {
  try {
    const [challenge] = await db.select().from(challenges).where(eq(challenges.id, id)).limit(1)

    return challenge || null
  } catch (error) {
    console.error("Error fetching challenge:", error)
    throw new Error("Failed to fetch challenge")
  }
}

export async function getChallengeByIdAndUserId(
  id: number,
  userId: number
): Promise<Challenge | null> {
  try {
    const [challenge] = await db
      .select()
      .from(challenges)
      .where(and(eq(challenges.id, id), eq(challenges.userId, userId)))
      .limit(1)

    return challenge || null
  } catch (error) {
    console.error("Error fetching challenge:", error)
    throw new Error("Failed to fetch challenge")
  }
}

export async function saveChallenge(data: NewChallenge): Promise<Challenge> {
  try {
    const [newChallenge] = await db
      .insert(challenges)
      .values({
        name: data.name,
        repoUrl: data.repoUrl,
        description: data.description,
        instructions: data.instructions,
        timeLimitToStart: data.timeLimitToStart ?? 72,
        timeLimitToComplete: data.timeLimitToComplete ?? 48,
        userId: data.userId,
      })
      .returning()

    return newChallenge
  } catch (error) {
    console.error("Error saving challenge:", error)
    throw new Error("Failed to save challenge")
  }
}
