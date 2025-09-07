export default function Welcome() {
  return (
    <section className="grid gap-4">
      <h1 className="text-3xl font-semibold">Welcome to The Retreat</h1>
      <p>Manage bookings, see prices and more — please log in to continue.</p>
      <a href="/auth/login" className="inline-block underline">Log in with Auth0</a>
    </section>
  )
}