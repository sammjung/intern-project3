"use client"

import { useActionState } from "react"

import { login } from "./actions"
import { Field, FieldContent, FieldLabel } from "@/components/ui/field"
import SubmitButton from "./submit-button"
import ErrorBanner from "@/components/error-banner"

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, {
    message: "",
  })

  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-8">Login</h1>

      {state?.message ? <ErrorBanner message={state.message} /> : null}

      <form action={formAction} className="space-y-6" noValidate>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <FieldContent>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue="admin@admin.com"
              required
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            />
          </FieldContent>
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <FieldContent>
            <input
              id="password"
              name="password"
              type="password"
              defaultValue="admin"
              required
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            />
          </FieldContent>
        </Field>

        <div className="flex gap-4">
          <SubmitButton pending={pending} />
        </div>
      </form>
    </div>
  )
}
