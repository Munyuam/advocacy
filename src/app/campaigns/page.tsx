import Link from 'next/link'
import EditorialImage from '@/components/ui/Image'

const CAMPAIGNS = [
  {
    title: 'Protecting Childhoods in Region X',
    slug: 'childrens-rights',
    summary: 'Emergency response and long-term protection programs for children.',
    image: 'https://images.unsplash.com/photo-1639391380020-5b9f64cc329e?q=80&w=1130&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Gender Equality Legal Aid',
    slug: 'gender-equality',
    summary: 'Legal aid, counseling and advocacy for survivors.',
    image: 'https://images.unsplash.com/photo-1680768807837-545880de1a9d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Climate Resilience Communities',
    slug: 'climate-justice',
    summary: 'Community-led climate resilience and relocation assistance.',
    image: 'https://images.unsplash.com/photo-1571845599234-790a035f6109?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Refugee Support & Integration',
    slug: 'refugee-support',
    summary: 'Immediate shelter, legal support and integration services.',
    image: 'https://images.unsplash.com/photo-1727475806600-ff8dc5d2cbfd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
]

export default function CampaignsPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-2xl text-[var(--color-navy)] mb-6">Campaigns</h1>

      <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CAMPAIGNS.map((c) => (
          <li key={c.slug}>
            <article className="border p-3 bg-white rounded-none h-full flex flex-col">
              <EditorialImage src={c.image} alt={`${c.title} cover image`} ratio={16 / 9} />
              <div className="mt-3 flex-1">
                <h2 className="font-serif text-lg text-[var(--color-navy)]">{c.title}</h2>
                <p className="text-sm text-[var(--color-ink)] mt-2">{c.summary}</p>
              </div>
              <div className="mt-3">
                <Link href={`/campaigns/${c.slug}`} className="text-sm font-bold text-[var(--color-amber)]">View campaign</Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </main>
  )
}
