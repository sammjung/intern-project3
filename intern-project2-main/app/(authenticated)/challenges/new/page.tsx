"use client"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { createChallenge } from "./actions"

export default function NewChallenge() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Create New Challenge</h1>

      <form action={createChallenge} className="space-y-6">
        <Field>
          <FieldLabel htmlFor="name">Challenge Name</FieldLabel>
          <FieldContent>
            <input
              id="name"
              name="name"
              type="text"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
            />
          </FieldContent>
          <FieldDescription>
            Give your challenge a descriptive name
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="repoUrl">GitHub Repo URL</FieldLabel>
          <FieldContent>
            <input
              id="repoUrl"
              name="repoUrl"
              type="url"
              placeholder="https://github.com/username/repo"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
            />
          </FieldContent>
          <FieldDescription>
            URL of the GitHub repository for this challenge
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <FieldContent>
            <textarea
              id="description"
              name="description"
              rows={3}
              className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
            />
          </FieldContent>
          <FieldDescription>
            A brief description of the challenge
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="instructions">Instructions</FieldLabel>
          <FieldContent>
            <textarea
              id="instructions"
              name="instructions"
              rows={6}
              className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
            />
          </FieldContent>
          <FieldDescription>
            Detailed instructions for completing the challenge
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="timeLimitToStart">
            Time Limit to Start (hours)
          </FieldLabel>
          <FieldContent>
            <input
              id="timeLimitToStart"
              name="timeLimitToStart"
              type="number"
              min="1"
              defaultValue="72"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
            />
          </FieldContent>
          <FieldDescription>
            How many hours users have to start the challenge
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="timeLimitToComplete">
            Time Limit to Complete (hours)
          </FieldLabel>
          <FieldContent>
            <input
              id="timeLimitToComplete"
              name="timeLimitToComplete"
              type="number"
              min="1"
              defaultValue="48"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              required
            />
          </FieldContent>
          <FieldDescription>
            How many hours users have to complete the challenge once started
          </FieldDescription>
        </Field>

        <div className="flex gap-4">
          <Button type="submit">Create Challenge</Button>
        </div>
      </form>
    </div>
  )
}