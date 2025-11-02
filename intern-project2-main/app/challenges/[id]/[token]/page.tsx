import { getChallenge } from "@/lib/models/challenges"
import { getCandidateByToken } from "@/lib/models/candidates"
import { notFound } from "next/navigation"
import { formatDateTime } from "@/lib/helpers/utils"
import { Separator } from "@/components/ui/separator"
import StartChallengeForm from "./StartChallengeForm"
import SubmitChallengeForm from "./SubmitChallengeForm"

export default async function StartChallengePage({
  params,
}: {
  params: Promise<{ id: string; token: string }>
}) {
  const { id, token } = await params

  const candidate = await getCandidateByToken(token)

  if (!candidate) {
    notFound()
  }

  if (candidate.challengeId !== parseInt(id)) {
    notFound()
  }

  const challenge = await getChallenge(parseInt(id))

  if (!challenge) {
    notFound()
  }

  const now = new Date()
  const hasExpired = now > candidate.expiresAt
  const hasStarted = candidate.startedAt !== null
  const hasFinished = candidate.finishedAt !== null

  const timeRemainingToStart = candidate.expiresAt.getTime() - now.getTime()
  const hoursRemainingToStart = Math.max(0, Math.floor(timeRemainingToStart / (1000 * 60 * 60)))
  const minutesRemainingToStart = Math.max(
    0,
    Math.floor((timeRemainingToStart % (1000 * 60 * 60)) / (1000 * 60))
  )

  const completionTimeRemaining = candidate.completionDeadline
    ? candidate.completionDeadline.getTime() - now.getTime()
    : 0
  const hoursRemainingToComplete = Math.max(
    0,
    Math.floor(completionTimeRemaining / (1000 * 60 * 60))
  )
  const minutesRemainingToComplete = Math.max(
    0,
    Math.floor((completionTimeRemaining % (1000 * 60 * 60)) / (1000 * 60))
  )
  const hasCompletionExpired = candidate.completionDeadline && now > candidate.completionDeadline

  return (
    <div className="w-full space-y-12">
      <div className="p-6 border rounded-lg bg-muted/50 space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Welcome, {candidate.name}! 👋</h2>
          <p className="text-sm text-muted-foreground mt-1">{candidate.email}</p>
        </div>

        <Separator />

        {!hasExpired && !hasStarted && (
          <div className="p-4 border border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800 rounded-lg">
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">
              ⏰ Time remaining to start: {hoursRemainingToStart}h {minutesRemainingToStart}m
            </p>
            <p className="text-xs text-blue-800 dark:text-blue-200 mt-1">
              You can start until: {formatDateTime(candidate.expiresAt)}
            </p>
          </div>
        )}

        {hasExpired && !hasStarted && (
          <div className="p-4 border border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 rounded-lg">
            <p className="text-sm font-semibold text-red-900 dark:text-red-100">
              ⚠️ This invitation has expired
            </p>
          </div>
        )}

        {hasStarted && !hasFinished && !hasCompletionExpired && (
          <div className="p-4 border border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800 rounded-lg">
            <p className="text-sm font-semibold text-green-900 dark:text-green-100">
              ⏰ Time remaining to complete: {hoursRemainingToComplete}h{" "}
              {minutesRemainingToComplete}m
            </p>
            {candidate.completionDeadline && (
              <p className="text-xs text-green-800 dark:text-green-200 mt-1">
                Complete by: {formatDateTime(candidate.completionDeadline)}
              </p>
            )}
          </div>
        )}

        {hasStarted && !hasFinished && hasCompletionExpired && (
          <div className="p-4 border border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 rounded-lg">
            <p className="text-sm font-semibold text-red-900 dark:text-red-100">
              ⚠️ Time to complete has expired
            </p>
          </div>
        )}

        {hasFinished && (
          <div className="p-4 border border-purple-200 bg-purple-50 dark:bg-purple-950 dark:border-purple-800 rounded-lg">
            <p className="text-sm font-semibold text-purple-900 dark:text-purple-100">
              ✅ Challenge submitted at: {formatDateTime(candidate.finishedAt)}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-bold">{challenge.name}</h1>
      </div>

      <div className="grid gap-8">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Description</h2>
          <p className="text-foreground leading-relaxed">{challenge.description}</p>
        </div>

        {hasStarted && (
          <div className="space-y-3">
            <h2 className="text-xl font-semibold">Instructions</h2>
            <p className="text-foreground leading-relaxed whitespace-pre-wrap">
              {challenge.instructions}
            </p>
          </div>
        )}

        {hasStarted && (
          <div className="space-y-3">
            <h2 className="text-xl font-semibold">Repository</h2>
            <a
              href={challenge.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline inline-block"
            >
              {challenge.repoUrl}
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 p-4 border rounded-lg">
            <h3 className="font-semibold text-sm text-muted-foreground">Time to Start</h3>
            <p className="text-2xl font-bold">{challenge.timeLimitToStart} hours</p>
          </div>
          <div className="space-y-2 p-4 border rounded-lg">
            <h3 className="font-semibold text-sm text-muted-foreground">
              Time to complete after start
            </h3>
            <p className="text-2xl font-bold">{challenge.timeLimitToComplete} hours</p>
          </div>
        </div>
      </div>

      {!hasExpired && !hasStarted && (
        <StartChallengeForm token={token} challengeId={parseInt(id)} />
      )}

      {hasStarted && !hasFinished && (
        <SubmitChallengeForm token={token} challengeId={parseInt(id)} />
      )}
    </div>
  )
}
