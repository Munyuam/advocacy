import Link from 'next/link'
import EditorialImage from '@/components/ui/Image'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

interface Resource {
  id: string
  kind: string
  title: string
  slug: string
  category: string | null
  body: string
  is_premium: boolean
  image_url: string | null
  published_at: string
}

async function getResources() {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )

  const { data, error } = await supabase
    .from('contents')
    .select('*')
    .order('published_at', { ascending: false })

  if (error) {
    console.error('Error fetching resources:', error)
    return []
  }

  return data || []
}

export default async function ResourcesPage() {
  const resources = await getResources()

  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-2xl text-[var(--color-navy)] mb-6">Resources</h1>

      {resources.length === 0 ? (
        <p className="text-[var(--color-ink)]">No resources available at this time.</p>
      ) : (
        <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((r: Resource) => (
            <li key={r.slug}>
              <article className="border p-3 bg-white rounded-none h-full flex flex-col">
                <EditorialImage 
                  src={`${r.image_url}`} 
                  alt={`${r.title} header image`} 
                  ratio={16/9} 
                />
                <div className="mt-3 flex-1">
                  <span className="text-xs uppercase text-[var(--color-amber)] font-bold">{r.kind.replace('_', ' ')}</span>
                  <h2 className="font-serif text-lg text-[var(--color-navy)] mt-2">{r.title}</h2>
                  <p className="text-sm text-[var(--color-ink)] mt-2 line-clamp-2">{r.body}</p>
                </div>
                <div className="mt-3">
                  <Link href={`/resources/${r.slug}`} className="text-sm font-bold text-[var(--color-amber)]">Read article</Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
