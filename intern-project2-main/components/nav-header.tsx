import Link from "next/link"
import { Button } from "@/components/ui/button"
import { logout } from "@/app/actions"

export function NavHeader() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/challenges">
              <Button variant="ghost" size="default">
                Challenges
              </Button>
            </Link>
            <Link href="/challenges/new">
              <Button variant="ghost" size="default">
                New Challenge
              </Button>
            </Link>
          </div>
          <form action={logout}>
            <Button type="submit" variant="outline" size="default">
              Logout
            </Button>
          </form>
        </nav>
      </div>
    </header>
  )
}
