import { Button } from "@/components/ui/button"

export default function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Signing in..." : "Sign In"}
    </Button>
  )
}
