"use server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { saveChallenge } from "@/lib/models/challenges"
import { requireAuth } from "@/lib/helpers/auth"

export async function createChallenge(formData: FormData) {
  const user = await requireAuth()

  const name = formData.get("name") as string
  const repoUrl = formData.get("repoUrl") as string
  const description = formData.get("description") as string
  const instructions = formData.get("instructions") as string
  const timeLimitToStart = parseInt(formData.get("timeLimitToStart") as string)
  const timeLimitToComplete = parseInt(formData.get("timeLimitToComplete") as string)

  let newChallenge

  try {
    newChallenge = await saveChallenge({
      name,
      repoUrl,
      description,
      instructions,
      timeLimitToStart,
      timeLimitToComplete,
      userId: user.id,
    })
  } catch (error) {
    console.error("Error creating challenge:", error)
    throw new Error("Failed to create challenge")
  }

  revalidatePath("/challenges")
  redirect(`/challenges/${newChallenge.id}`)
}
