"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import ErrorBanner from "@/components/error-banner"
import { startChallenge } from "./actions"

interface StartChallengeFormProps {
  token: string
  challengeId: number
}

export default function StartChallengeForm({ token, challengeId }: StartChallengeFormProps) {
  const [state, formAction, isPending] = useActionState(
    startChallenge.bind(null, token, challengeId),
    { message: "" }
  )

  return (
    <div className="space-y-6">
      {state.message && <ErrorBanner message={state.message} />}

      <form action={formAction} className="flex justify-center">
        <Button type="submit" size="lg" className="text-lg px-8 py-6" disabled={isPending}>
          {isPending ? "Starting..." : "Start Challenge Now"}
        </Button>
      </form>
    </div>
  )
}
