"use server"

import {
  getCandidateByToken,
  updateCandidateStart,
  updateCandidateFinish,
} from "@/lib/models/candidates"
import { getChallenge } from "@/lib/models/challenges"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function startChallenge(token: string, challengeId: number) {
  const candidate = await getCandidateByToken(token)

  if (!candidate) {
    return { message: "Invalid token" }
  }

  if (candidate.challengeId !== challengeId) {
    return { message: "Challenge ID mismatch" }
  }

  const challenge = await getChallenge(challengeId)

  if (!challenge) {
    return { message: "Challenge not found" }
  }

  const now = new Date()
  if (now > candidate.expiresAt) {
    return {
      message: "The invitation has expired. You can no longer start this challenge.",
    }
  }

  if (candidate.startedAt) {
    return { message: "This challenge has already been started" }
  }

  const completionDeadline = new Date(
    now.getTime() + challenge.timeLimitToComplete * 60 * 60 * 1000
  )

  try {
    await updateCandidateStart(candidate.id, now, completionDeadline)
  } catch (error) {
    console.error("Error starting challenge:", error)
    return { message: "Failed to start challenge. Please try again." }
  }

  revalidatePath(`/challenges/${challengeId}/${token}`)
  redirect(`/challenges/${challengeId}/${token}`)
}

export async function submitChallenge(token: string, challengeId: number) {
  const candidate = await getCandidateByToken(token)

  if (!candidate) {
    return { message: "Invalid token" }
  }

  if (candidate.challengeId !== challengeId) {
    return { message: "Challenge ID mismatch" }
  }

  const challenge = await getChallenge(challengeId)

  if (!challenge) {
    return { message: "Challenge not found" }
  }

  if (!candidate.startedAt) {
    return { message: "You must start the challenge before submitting it" }
  }

  if (candidate.finishedAt) {
    return { message: "This challenge has already been submitted" }
  }

  const now = new Date()
  if (candidate.completionDeadline && now > candidate.completionDeadline) {
    return {
      message: "The time to complete has expired. Your submission will be marked as late.",
    }
  }

  try {
    await updateCandidateFinish(candidate.id, now)
  } catch (error) {
    console.error("Error submitting challenge:", error)
    return { message: "Failed to submit challenge. Please try again." }
  }

  revalidatePath(`/challenges/${challengeId}/${token}`)
  redirect(`/challenges/${challengeId}/${token}`)
}
