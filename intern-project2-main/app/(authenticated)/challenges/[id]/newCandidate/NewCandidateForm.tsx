"use client"

import { useActionState } from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { createCandidate } from "./actions"
import { type Challenge } from "@/lib/db/schema"
import ErrorBanner from "@/components/error-banner"

interface NewCandidateFormProps {
  challenge: Challenge
  challengeId: number
}

export default function NewCandidateForm({ challenge, challengeId }: NewCandidateFormProps) {
  const [state, formAction, isPending] = useActionState(createCandidate.bind(null, challengeId), {
    message: "",
  })

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Send Challenge to Candidate</h1>
        <p className="text-muted-foreground">
          Challenge: <span className="font-medium text-foreground">{challenge.name}</span>
        </p>
      </div>

      {state?.message ? <ErrorBanner message={state.message} /> : null}

      <form action={formAction} className="space-y-6">
        <Field>
          <FieldLabel htmlFor="name">Candidate Name</FieldLabel>
          <FieldContent>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="John Doe"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
              disabled={isPending}
            />
          </FieldContent>
          <FieldDescription>Enter the candidate&#39;s full name</FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email Address</FieldLabel>
          <FieldContent>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="john@example.com"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
              disabled={isPending}
            />
          </FieldContent>
          <FieldDescription>
            The candidate will receive an email notification at this address
          </FieldDescription>
        </Field>

        <div className="flex gap-4">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Sending..." : "Send to Candidate"}
          </Button>
          <Button type="button" variant="outline" asChild disabled={isPending}>
            <Link href={`/challenges/${challengeId}`}>Cancel</Link>
          </Button>
        </div>
      </form>

      <div className="p-4 border rounded-lg bg-muted/50 space-y-2">
        <h3 className="font-semibold text-sm">Challenge Details:</h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Time to start: {challenge.timeLimitToStart} hours from notification</li>
          <li>• Time to complete: {challenge.timeLimitToComplete} hours after starting</li>
        </ul>
      </div>
    </div>
  )
}
