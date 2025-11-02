import { getChallenge } from "@/lib/models/challenges"
import { notFound } from "next/navigation"
import NewCandidateForm from "./NewCandidateForm"

export default async function NewCandidatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const challenge = await getChallenge(parseInt(id))

  if (!challenge) {
    notFound()
  }

  return <NewCandidateForm challenge={challenge} challengeId={parseInt(id)} />
}
