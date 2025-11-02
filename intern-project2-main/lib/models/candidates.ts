import { db } from "@/lib/db"
import { candidates, type Candidate, type NewCandidate } from "@/lib/db/schema"
import { eq, desc, and } from "drizzle-orm"

export async function getCandidates(challengeId: number): Promise<Candidate[]> {
  try {
    return await db
      .select()
      .from(candidates)
      .where(eq(candidates.challengeId, challengeId))
      .orderBy(desc(candidates.createdAt))
  } catch (error) {
    console.error("Error fetching candidates:", error)
    throw new Error("Failed to fetch candidates")
  }
}

export async function getCandidate(email: string, challengeId: number): Promise<Candidate | null> {
  try {
    const [candidate] = await db
      .select()
      .from(candidates)
      .where(and(eq(candidates.email, email), eq(candidates.challengeId, challengeId)))

    return candidate || null
  } catch (error) {
    console.error("Error fetching candidate:", error)
    throw new Error("Failed to fetch candidate")
  }
}

export async function getCandidateByToken(token: string): Promise<Candidate | null> {
  try {
    const [candidate] = await db
      .select()
      .from(candidates)
      .where(eq(candidates.token, token))
      .limit(1)

    return candidate || null
  } catch (error) {
    console.error("Error fetching candidate by token:", error)
    throw new Error("Failed to fetch candidate")
  }
}

export async function saveCandidate(data: NewCandidate): Promise<Candidate> {
  try {
    const [newCandidate] = await db.insert(candidates).values(data).returning()

    return newCandidate
  } catch (error) {
    console.error("Error saving candidate:", error)
    throw new Error("Failed to save candidate")
  }
}

export async function updateCandidateStart(
  candidateId: number,
  startedAt: Date,
  completionDeadline: Date
): Promise<Candidate> {
  try {
    const [updatedCandidate] = await db
      .update(candidates)
      .set({
        startedAt,
        completionDeadline,
        updatedAt: new Date(),
      })
      .where(eq(candidates.id, candidateId))
      .returning()

    return updatedCandidate
  } catch (error) {
    console.error("Error updating candidate:", error)
    throw new Error("Failed to update candidate")
  }
}

export async function updateCandidateFinish(
  candidateId: number,
  finishedAt: Date
): Promise<Candidate> {
  try {
    const [updatedCandidate] = await db
      .update(candidates)
      .set({
        finishedAt,
        updatedAt: new Date(),
      })
      .where(eq(candidates.id, candidateId))
      .returning()

    return updatedCandidate
  } catch (error) {
    console.error("Error finishing candidate:", error)
    throw new Error("Failed to finish candidate")
  }
}
