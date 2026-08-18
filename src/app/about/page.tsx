import Link from 'next/link'

export default function AboutIndex() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-2xl text-[var(--color-navy)] mb-6">About</h1>

      <p className="text-[var(--color-ink)] mb-6 max-w-2xl">We investigate, publish, and act on human rights issues around the world. Learn more about our mission, values, and impact.</p>

      <ul className="space-y-3">
        <li><Link href="/about/mission" className="text-[var(--color-navy)] font-bold">Mission</Link></li>
        <li><Link href="/about/values" className="text-[var(--color-navy)] font-bold">Values</Link></li>
        <li><Link href="/about/impact" className="text-[var(--color-navy)] font-bold">Impact</Link></li>
        <li><Link href="/about/team" className="text-[var(--color-navy)] font-bold">Team</Link></li>
        <li><Link href="/about/contact" className="text-[var(--color-navy)] font-bold">Contact</Link></li>
      </ul>
    </main>
  )
}
