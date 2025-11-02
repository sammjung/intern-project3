import { getChallenge } from "@/lib/models/challenges"
import { getCandidates } from "@/lib/models/candidates"
import { notFound } from "next/navigation"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { formatDateTime } from "@/lib/helpers/utils"

export default async function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const challenge = await getChallenge(parseInt(id))

  if (!challenge) {
    notFound()
  }

  const candidates = await getCandidates(parseInt(id))

  return (
    <div className="w-full space-y-12">
      {/* Challenge Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">{challenge.name}</h1>
        <p className="text-muted-foreground text-sm">
          Created {challenge.createdAt.toLocaleDateString()}
        </p>
      </div>

      {/* Challenge Details */}
      <div className="grid gap-8">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Description</h2>
          <p className="text-foreground leading-relaxed">{challenge.description}</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Instructions</h2>
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">
            {challenge.instructions}
          </p>
        </div>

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 p-4 border rounded-lg">
            <h3 className="font-semibold text-sm text-muted-foreground">Time to Start</h3>
            <p className="text-2xl font-bold">{challenge.timeLimitToStart} hours</p>
          </div>
          <div className="space-y-2 p-4 border rounded-lg">
            <h3 className="font-semibold text-sm text-muted-foreground">Time to Complete</h3>
            <p className="text-2xl font-bold">{challenge.timeLimitToComplete} hours</p>
          </div>
        </div>
      </div>

      <Separator className="my-12" />

      {/* Candidates Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">Candidates</h2>
          <Button asChild size="lg">
            <Link href={`/challenges/${id}/newCandidate`}>Send to Candidate</Link>
          </Button>
        </div>

        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Notified</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead>Started</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Finished</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {candidates.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    No candidates yet for this challenge.
                  </TableCell>
                </TableRow>
              ) : (
                candidates.map((candidate) => (
                  <TableRow key={candidate.id}>
                    <TableCell className="font-medium">{candidate.name}</TableCell>
                    <TableCell>{candidate.email}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {formatDateTime(candidate.notifiedAt)}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {formatDateTime(candidate.expiresAt)}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {formatDateTime(candidate.startedAt)}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {formatDateTime(candidate.completionDeadline)}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {formatDateTime(candidate.finishedAt)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
