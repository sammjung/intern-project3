"use client"

import { useActionState } from "react"

import { Button } from "@/components/ui/button"
import ErrorBanner from "@/components/error-banner"
import { submitChallenge } from "./actions"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface SubmitChallengeFormProps {
  token: string
  challengeId: number
}

export default function SubmitChallengeForm({ token, challengeId }: SubmitChallengeFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitChallenge.bind(null, token, challengeId),
    { message: "" }
  )

  return (
    <div className="space-y-6">
      {state.message && <ErrorBanner message={state.message} />}

      <div className="flex justify-center">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="lg" className="text-lg px-8 py-6" disabled={isPending}>
              {isPending ? "Submitting..." : "Submit Challenge"}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to submit?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. Once you submit the challenge, you will not be able to
                make any more changes. Make sure you have pushed all your code to the repository
                before submitting.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
              <form action={formAction}>
                <AlertDialogAction type="submit" disabled={isPending} className="w-full">
                  {isPending ? "Submitting..." : "Continue"}
                </AlertDialogAction>
              </form>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}
