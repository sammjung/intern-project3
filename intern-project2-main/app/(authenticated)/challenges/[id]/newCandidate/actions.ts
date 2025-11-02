"use server"

import { getCandidate, saveCandidate } from "@/lib/models/candidates"
import { getChallenge } from "@/lib/models/challenges"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { sendEmail } from "@/lib/email"
import { generateToken } from "@/lib/helpers/utils"

export async function createCandidate(
  challengeId: number,
  _: { message?: string },
  formData: FormData
) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string

  const challenge = await getChallenge(challengeId)

  if (!challenge) {
    return { message: "Challenge not found" }
  }

  const now = new Date()
  const expiresAt = new Date(now.getTime() + challenge.timeLimitToStart * 60 * 60 * 1000)

  const existingCandidate = await getCandidate(email, challengeId)
  if (existingCandidate) {
    return { message: "Candidate already exists for this challenge" }
  }

  const token = generateToken()

  try {
    await saveCandidate({
      name,
      email,
      token,
      challengeId,
      notifiedAt: now,
      expiresAt,
      startedAt: null,
      completionDeadline: null,
      finishedAt: null,
    })
  } catch (error) {
    console.error("Error creating candidate:", error)
    return { message: "Failed to create candidate" }
  }

  const challengeUrl = `${process.env.NEXT_PUBLIC_APP_URL}/challenges/${challengeId}/${token}`

  try {
    await sendEmail({
      to: email,
      subject: `You've been invited to complete the ${challenge.name} challenge`,
      template: "candidate-notification",
      props: {
        candidateName: name,
        challengeName: challenge.name,
        challengeUrl,
        expiresAt,
        hoursToStart: challenge.timeLimitToStart,
      },
    })
  } catch (error) {
    console.error("Error sending email:", error)
    return { message: "Failed to send invitation email" }
  }

  revalidatePath(`/challenges/${challengeId}`)
  redirect(`/challenges/${challengeId}`)
}
