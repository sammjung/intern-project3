import Link from "next/link"

import { getChallenges } from "@/lib/models/challenges"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { requireAuth } from "@/lib/helpers/auth"

export default async function ChallengesPage() {
  const user = await requireAuth()
  const challenges = await getChallenges(user.id)

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center gap-3">
        <h1 className="text-3xl font-bold">Challenges</h1>
        <div className="flex items-center gap-3">
          <Button asChild>
            <Link href="/challenges/new">Create New Challenge</Link>
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Time to Start</TableHead>
              <TableHead>Time to Complete</TableHead>
              <TableHead>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {challenges.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No challenges found. Create your first challenge!
                </TableCell>
              </TableRow>
            ) : (
              challenges.map((challenge) => (
                <TableRow key={challenge.id}>
                  <TableCell className="font-medium">
                    <Link
                      href={`/challenges/${challenge.id}`}
                      className="text-primary hover:underline"
                    >
                      {challenge.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-md truncate text-muted-foreground">
                      {challenge.description}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {challenge.timeLimitToStart}h
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {challenge.timeLimitToComplete}h
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(challenge.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
