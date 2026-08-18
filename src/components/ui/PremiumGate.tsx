import Link from 'next/link'

export default function PremiumGate({ title }: { title: string }) {
  return (
    <div role="region" aria-labelledby="premium-heading" className="border p-6 bg-white rounded-none">
      <h2 id="premium-heading" className="font-serif text-lg text-[var(--color-navy)] mb-2">{title}</h2>
      <p className="text-sm text-[var(--color-ink)] mb-4">This content is part of our premium research collection. Premium members receive full access to downloadable reports and teaching packs.</p>
      <div className="flex items-center gap-4">
        <Link href="/account/premium" className="bg-[var(--color-amber)] text-[var(--color-navy)] px-5 py-2 font-bold rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]">Upgrade to Premium</Link>
        <Link href="/resources" className="text-sm text-[var(--color-navy)] underline underline-offset-4">See free resources</Link>
      </div>
    </div>
  )
}
