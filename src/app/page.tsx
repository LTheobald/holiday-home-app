import Link from "next/link"
import { redirect } from "next/navigation"
import { auth0 } from "@/lib/auth0"

export default async function Home() {
  const session = await auth0.getSession()
  const user = session?.user

  if (!user) {
    // Show welcome / login
    return (
      <section className="grid gap-6">
        <h1 className="text-3xl font-semibold">Welcome to The Retreat</h1>
        <p>Log in to see your dashboard and manage bookings.</p>
        {/* Auth0 v4: use <a>, not <Link>, for auth endpoints */}
        <a href="/auth/login" className="underline">Login</a>
      </section>
    )
  }

  // Already authenticated → go to dashboard
  redirect("/dashboard")
}