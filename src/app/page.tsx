import EditorialImage from "@/components/ui/Image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full">
      <main className="container mx-auto px-4 py-12">
        <section aria-labelledby="home-hero" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h1 id="home-hero" className="font-serif text-4xl leading-tight text-[var(--color-navy)] mb-4">
              Evidence-led advocacy for vulnerable communities
            </h1>
            <p className="text-lg text-[var(--color-ink)] mb-6 max-w-2xl">
              Investigations, policy briefs, and field reports that support durable change. We partner with
              frontline organizations to publish rigorous, grounded research and deliver practical tools for
              advocates and policymakers.
            </p>

            <div className="flex items-center gap-4">
              <Link href="/donate" className="inline-block bg-[var(--color-amber)] text-[var(--color-navy)] px-6 py-3 text-sm font-bold rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]">
                Donate now
              </Link>
              <Link href="/search" className="text-sm font-medium text-[var(--color-navy)] underline underline-offset-4 decoration-2 decoration-[var(--color-amber)]">
                Explore research
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src="https://images.unsplash.com/photo-1584789900056-ab7635f6d5aa?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Field researcher interviewing a community member in natural light"
              ratio={4 / 3}
            />
          </div>
        </section>

        <section aria-labelledby="featured-campaigns" className="mt-12">
          <h2 id="featured-campaigns" className="font-serif text-2xl text-[var(--color-navy)] mb-6">Active campaigns</h2>
          <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <li>
              <article className="border p-4 bg-white rounded-none h-full flex flex-col">
                <EditorialImage src="https://images.unsplash.com/photo-1639391380020-5b9f64cc329e?q=80&w=1130&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Children receiving supplies in a community centre" ratio={16 / 9} />
                <div className="mt-4 flex-1">
                  <h3 className="font-serif text-lg text-[var(--color-navy)]">Protecting Childhoods in Region X</h3>
                  <p className="text-sm text-[var(--color-ink)] mt-2">Emergency response and long-term protection programs for children.</p>
                </div>
                <div className="mt-4">
                  <Link href="/campaigns/childrens-rights" className="text-sm font-bold text-[var(--color-amber)]">Read campaign</Link>
                </div>
              </article>
            </li>

            <li>
              <article className="border p-4 bg-white rounded-none h-full flex flex-col">
                <EditorialImage src="https://images.unsplash.com/photo-1680768807837-545880de1a9d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Legal advisor consulting with survivor in office" ratio={16 / 9} />
                <div className="mt-4 flex-1">
                  <h3 className="font-serif text-lg text-[var(--color-navy)]">Gender Equality Legal Aid</h3>
                  <p className="text-sm text-[var(--color-ink)] mt-2">Legal aid, counseling and advocacy for survivors.</p>
                </div>
                <div className="mt-4">
                  <Link href="/campaigns/gender-equality" className="text-sm font-bold text-[var(--color-amber)]">Read campaign</Link>
                </div>
              </article>
            </li>

            <li>
              <article className="border p-4 bg-white rounded-none h-full flex flex-col">
                <EditorialImage src="https://images.unsplash.com/photo-1571845599234-790a035f6109?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Community meeting about climate resilience in a coastal town" ratio={16 / 9} />
                <div className="mt-4 flex-1">
                  <h3 className="font-serif text-lg text-[var(--color-navy)]">Climate Resilience Communities</h3>
                  <p className="text-sm text-[var(--color-ink)] mt-2">Community-led climate resilience and relocation assistance.</p>
                </div>
                <div className="mt-4">
                  <Link href="/campaigns/climate-justice" className="text-sm font-bold text-[var(--color-amber)]">Read campaign</Link>
                </div>
              </article>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
