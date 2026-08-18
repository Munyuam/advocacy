"use client"

import { useState, use } from "react"
import Link from "next/link"

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const params = use(searchParams)

  const [query, setQuery] = useState(params.q || "")
  const [results, setResults] = useState<any[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function doSearch(e?: React.FormEvent) {
    if (e) e.preventDefault()

    // Remove spaces from the beginning and end
    const trimmedQuery = query.trim()

    // Don't search if the input is empty or contains only spaces
    if (!trimmedQuery) {
      setResults(null)
      setError("Please enter something to search.")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(trimmedQuery)}`
      )

      if (!res.ok) {
        throw new Error("Search failed")
      }

      const json = await res.json()

      setResults(json.results || [])
    } catch (error) {
      console.error("Search error:", error)
      setError("Unable to complete the search. Please try again.")
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container mx-auto px-4 py-12">

      <h1 className="font-serif text-2xl text-[var(--color-navy)] mb-4">
        Search
      </h1>

      <form onSubmit={doSearch} className="mb-8">
        <label
          htmlFor="search"
          className="sr-only"
        >
          Search
        </label>

        <div className="flex w-full gap-3">
          <input
            id="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reports and articles"
            className="w-[80%] border border-black p-3 rounded-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-[20%] bg-[var(--color-amber)] text-[var(--color-navy)] px-1 py-1 font-bold rounded-none disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </form>

      {error && (
        <div className="mb-6 border border-black bg-white p-4">
          <p className="text-sm text-[var(--color-ink)]">
            {error}
          </p>
        </div>
      )}

      {results && !loading && (
        <>
          {results.length === 0 ? (
            <div className="border border-black/10 bg-white p-6">
              <h2 className="font-serif text-lg text-[var(--color-navy)]">
                No results found
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Try searching with different keywords.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((r) => (
                <article
                  key={r.id}
                  className="border border-black p-5 bg-white rounded-none "
                >
                  <h2 className="font-serif text-xl text-[var(--color-navy)]">
                    {r.title}
                  </h2>

                  <p className="text-sm text-[var(--color-ink)] mt-2">
                    {r.kind} {r.category && `— ${r.category}`}
                  </p>

                  {r.is_premium && (
                    <span className="inline-block mt-3 text-xs uppercase bg-[var(--color-amber)] text-[var(--color-navy)] px-2 py-1 font-bold">
                      Premium
                    </span>
                  )}

                  <div className="mt-5">
                    <Link
                      href={
                        r.type === "campaign"
                          ? `/campaigns/${r.slug}`
                          : `/resources/${r.slug}`
                      }
                      className="text-sm font-bold text-[var(--color-amber)] hover:underline"
                    >
                      Open
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  )
}