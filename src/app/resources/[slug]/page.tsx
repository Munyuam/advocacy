"use client"

import { use, useEffect, useMemo, useState } from "react"
import EditorialImage from "@/components/ui/Image"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface Resource {
  id: string
  kind: string
  title: string
  slug: string
  category: string | null
  body: string
  is_premium: boolean
  image_url: string | null
  source_citation: string | null
  published_at: string
}

interface User {
  id: string
  email: string
  is_premium_member: boolean
}

export default function ResourceDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const pathname = usePathname()

  const [resource, setResource] = useState<Resource | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [fontSize, setFontSize] = useState(18)
  const [readingProgress, setReadingProgress] = useState(0)
  const [copied, setCopied] = useState(false)
  const [showContents, setShowContents] = useState(true)

  /*
   * Load resource and user
   */
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)

        const resourceResponse = await fetch(
          `/api/resources/${slug}`
        )

        if (!resourceResponse.ok) {
          setError("Resource not found")
          setLoading(false)
          return
        }

        const resourceData = await resourceResponse.json()

        setResource(resourceData.resource)

        const userResponse = await fetch("/api/auth/me")

        if (userResponse.ok) {
          const userData = await userResponse.json()
          setUser(userData.user)
        }

        setLoading(false)
      } catch (err) {
        console.error("[ResourceDetail] Error:", err)
        setError("Failed to load resource")
        setLoading(false)
      }
    }

    loadData()
  }, [slug])

  /*
   * Reading progress
   */
  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY
      const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight

      if (documentHeight <= 0) {
        setReadingProgress(0)
        return
      }

      const progress =
        (scrollTop / documentHeight) * 100

      setReadingProgress(
        Math.min(100, Math.max(0, progress))
      )
    }

    window.addEventListener("scroll", handleScroll)

    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  /*
   * Split article into paragraphs
   */
  const paragraphs = useMemo(() => {
    if (!resource?.body) return []

    return resource.body
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean)
  }, [resource])

  /*
   * Estimated reading time
   */
  const readingTime = useMemo(() => {
    if (!resource?.body) return 1

    const words = resource.body
      .trim()
      .split(/\s+/).length

    return Math.max(1, Math.ceil(words / 200))
  }, [resource])

  /*
   * Generate article sections from paragraphs.
   *
   * Since the database currently contains plain text,
   * the first sentence/line of each paragraph is used
   * as a navigational label.
   */
  const articleSections = useMemo(() => {
    return paragraphs.map((paragraph, index) => {
      const firstSentence =
        paragraph.split(/[.!?]/)[0]

      return {
        id: `section-${index + 1}`,
        label:
          firstSentence.length > 60
            ? `${firstSentence.substring(0, 60)}...`
            : firstSentence,
      }
    })
  }, [paragraphs])

  /*
   * Full URL
   */
  const getShareUrl = () => {
    if (typeof window !== "undefined") {
      return window.location.href
    }

    return pathname
  }

  /*
   * Native share
   */
  async function handleNativeShare() {
    if (!resource) return

    const url = getShareUrl()

    try {
      if (navigator.share) {
        await navigator.share({
          title: resource.title,
          text: `Read "${resource.title}"`,
          url,
        })
      } else {
        await handleCopyLink()
      }
    } catch (error) {
      // User cancelled native share.
      console.log("Share cancelled")
    }
  }

  /*
   * Copy URL
   */
  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(
        getShareUrl()
      )

      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.error("Could not copy link:", error)
    }
  }

  /*
   * WhatsApp
   */
  function shareWhatsApp() {
    if (!resource) return

    const url = getShareUrl()

    const text = `${resource.title}\n\n${url}`

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    )
  }

  /*
   * Facebook
   */
  function shareFacebook() {
    const url = getShareUrl()

    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        url
      )}`,
      "_blank",
      "noopener,noreferrer,width=600,height=500"
    )
  }

  /*
   * X / Twitter
   */
  function shareX() {
    if (!resource) return

    const url = getShareUrl()

    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        resource.title
      )}&url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer,width=600,height=500"
    )
  }

  /*
   * Jump to article section
   */
  function scrollToSection(id: string) {
    const element = document.getElementById(id)

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  /*
   * PDF download
   */
  async function handleDownloadPDF() {
    if (!resource || !user?.is_premium_member) {
      return
    }

    setDownloading(true)

    try {
      

    
    } catch (err) {
      console.error(
        "[ResourceDetail] Download error:",
        err
      )

      alert("Failed to download PDF")
    } finally {
      setDownloading(false)
    }
  }

  /*
   * Loading
   */
  if (loading) {
    return (
      <main className="container mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-24 bg-gray-200" />
          <div className="h-10 w-2/3 bg-gray-200" />
          <div className="aspect-video bg-gray-200" />
          <div className="h-4 w-full bg-gray-200" />
          <div className="h-4 w-5/6 bg-gray-200" />
          <div className="h-4 w-4/6 bg-gray-200" />
        </div>
      </main>
    )
  }

  /*
   * Error
   */
  if (error || !resource) {
    return (
      <main className="container mx-auto px-4 py-12">
        <p className="text-[var(--color-ink)]">
          {error || "Resource not found."}
        </p>

        <Link
          href="/resources"
          className="text-sm font-bold text-[var(--color-amber)] mt-4 inline-block"
        >
          ← Back to resources
        </Link>
      </main>
    )
  }

  /*
   * Premium gate
   */
  if (
    resource.is_premium &&
    !user?.is_premium_member
  ) {
    return (
      <main className="container mx-auto px-4 py-12">
        <article className="max-w-5xl mx-auto">

          <Link
            href="/resources"
            className="text-sm font-bold text-[var(--color-amber)] mb-6 inline-block"
          >
            ← Back to resources
          </Link>

          <div className="mb-6">
            <span className="text-xs uppercase tracking-widest font-bold text-[var(--color-amber)]">
              Premium resource
            </span>

            <h1 className="font-serif text-4xl text-[var(--color-navy)] mt-2">
              {resource.title}
            </h1>
          </div>

          <EditorialImage
            src={
              resource.image_url ||
              "https://images.unsplash.com/photo-1507842072343-583f20270319?q=80&w=1170&auto=format&fit=crop"
            }
            alt={`${resource.title} header`}
            ratio={16 / 9}
          />

          <div className="mt-8 border-l-4 border-[var(--color-amber)] bg-amber-50 p-6">

            <h2 className="font-serif text-2xl text-[var(--color-navy)] mb-3">
              Premium Content
            </h2>

            <p className="text-[var(--color-ink)] leading-7 mb-5">
              This resource is available exclusively
              to premium members. Upgrade your
              membership to access the complete
              resource and additional premium
              materials.
            </p>

            <Link
              href="/account/premium"
              className="inline-block bg-[var(--color-amber)] text-[var(--color-navy)] px-5 py-3 font-bold hover:opacity-90"
            >
              Upgrade to Premium
            </Link>

          </div>
        </article>
      </main>
    )
  }

  /*
   * Normal resource
   */
  return (
    <>
      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-black/5">
        <div
          className="h-full bg-[var(--color-amber)] transition-all duration-100"
          style={{
            width: `${readingProgress}%`,
          }}
        />
      </div>

      <main className="container mx-auto px-4 py-12">

        <article className="max-w-6xl mx-auto">

          {/* Back */}
          <Link
            href="/resources"
            className="text-sm font-bold text-[var(--color-amber)] mb-6 inline-block"
          >
            ← Back to resources
          </Link>

          {/* Article header */}
          <header className="max-w-4xl">

            <div className="flex flex-wrap gap-2 items-center mb-3">

              <span className="text-xs uppercase tracking-widest font-bold text-[var(--color-amber)]">
                {resource.kind.replaceAll("_", " ")}
              </span>

              {resource.category && (
                <>
                  <span className="text-gray-400">
                    /
                  </span>

                  <span className="text-xs uppercase tracking-widest text-gray-500">
                    {resource.category.replaceAll(
                      "-",
                      " "
                    )}
                  </span>
                </>
              )}

            </div>

            <h1 className="font-serif text-4xl md:text-5xl leading-tight text-[var(--color-navy)]">
              {resource.title}
            </h1>

            {/* Metadata */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm text-gray-500">

              <span>
                Published{" "}
                {new Intl.DateTimeFormat(
                  "en-US",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                ).format(
                  new Date(resource.published_at)
                )}
              </span>

              <span>
                {readingTime} min read
              </span>

              <span>
                {paragraphs.length} sections
              </span>

            </div>

          </header>

          {/* Hero image */}
          <div className="mt-8">
            <EditorialImage
              src={
                resource.image_url ||
                "https://images.unsplash.com/photo-1507842072343-583f20270319?q=80&w=1170&auto=format&fit=crop"
              }
              alt={`${resource.title} header`}
              ratio={16 / 9}
            />
          </div>

          {/* Sharing toolbar */}
          <div className="mt-6 border-y border-black/10 py-4">

            <div className="flex flex-wrap items-center gap-2">

              <span className="text-sm font-bold text-[var(--color-navy)] mr-2">
                Share
              </span>

              <button
                onClick={handleNativeShare}
                className="px-3 py-2 text-xs font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
              >
                Share
              </button>

              <button
                onClick={shareWhatsApp}
                className="px-3 py-2 text-xs font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
              >
                WhatsApp
              </button>

              <button
                onClick={shareFacebook}
                className="px-3 py-2 text-xs font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
              >
                Facebook
              </button>

              <button
                onClick={shareX}
                className="px-3 py-2 text-xs font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
              >
                X
              </button>

              <button
                onClick={handleCopyLink}
                className="px-3 py-2 text-xs font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
              >
                {copied
                  ? "✓ Link copied"
                  : "Copy link"}
              </button>

            </div>

          </div>

          {/* Main content */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-10">

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">

              {/* Contents */}
              <div className="border border-black/10 bg-white p-5 sticky top-8">

                <button
                  onClick={() =>
                    setShowContents(
                      !showContents
                    )
                  }
                  className="w-full flex items-center justify-between font-serif text-lg text-[var(--color-navy)]"
                >
                  <span>
                    On this page
                  </span>

                  <span>
                    {showContents
                      ? "−"
                      : "+"}
                  </span>
                </button>

                {showContents && (
                  <nav className="mt-4 space-y-2">

                    {articleSections.map(
                      (section) => (
                        <button
                          key={section.id}
                          onClick={() =>
                            scrollToSection(
                              section.id
                            )
                          }
                          className="block w-full text-left text-xs leading-5 text-gray-600 hover:text-[var(--color-amber)] transition"
                        >
                          {section.label}
                        </button>
                      )
                    )}

                  </nav>
                )}

              </div>

              {/* Reading controls */}
              <div className="border border-black/10 bg-white p-5">

                <h3 className="font-serif text-lg text-[var(--color-navy)]">
                  Reading settings
                </h3>

                <p className="text-xs text-gray-500 mt-1 mb-4">
                  Adjust text size for easier reading.
                </p>

                <div className="flex gap-2">

                  <button
                    onClick={() =>
                      setFontSize(
                        Math.max(
                          14,
                          fontSize - 2
                        )
                      )
                    }
                    className="flex-1 border border-black/15 py-2 font-bold hover:bg-gray-50"
                    aria-label="Decrease font size"
                  >
                    A−
                  </button>

                  <button
                    onClick={() =>
                      setFontSize(18)
                    }
                    className="flex-1 border border-black/15 py-2 font-bold hover:bg-gray-50"
                  >
                    A
                  </button>

                  <button
                    onClick={() =>
                      setFontSize(
                        Math.min(
                          26,
                          fontSize + 2
                        )
                      )
                    }
                    className="flex-1 border border-black/15 py-2 font-bold hover:bg-gray-50"
                    aria-label="Increase font size"
                  >
                    A+
                  </button>

                </div>

              </div>

              {/* Resource information */}
              <div className="border border-black/10 bg-white p-5">

                <h3 className="font-serif text-lg text-[var(--color-navy)] mb-4">
                  About this resource
                </h3>

                <div className="space-y-3">

                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Type
                    </p>

                    <p className="text-sm font-medium text-[var(--color-ink)]">
                      {resource.kind.replaceAll(
                        "_",
                        " "
                      )}
                    </p>
                  </div>

                  {resource.category && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-gray-500">
                        Category
                      </p>

                      <p className="text-sm font-medium text-[var(--color-ink)]">
                        {resource.category.replaceAll(
                          "-",
                          " "
                        )}
                      </p>
                    </div>
                  )}

                  {resource.source_citation && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-gray-500">
                        Source
                      </p>

                      <p className="text-sm text-[var(--color-ink)]">
                        {resource.source_citation}
                      </p>
                    </div>
                  )}

                </div>

                {user?.is_premium_member && (
                  <button
                    onClick={handleDownloadPDF}
                    disabled={downloading}
                    className="w-full mt-5 bg-[var(--color-amber)] text-[var(--color-navy)] px-4 py-3 font-bold disabled:opacity-50 hover:opacity-90 transition"
                  >
                    {downloading
                      ? "Downloading..."
                      : "↓ Download as PDF"}
                  </button>
                )}

                {resource.is_premium &&
                  user?.is_premium_member && (
                    <p className="text-xs text-green-600 font-medium mt-4">
                      ✓ Premium member access
                    </p>
                  )}

              </div>

            </aside>

            {/* Article body */}
            <div className="lg:col-span-3">

              <section
                aria-labelledby="resource-body"
                className="max-w-3xl"
              >

                <h2
                  id="resource-body"
                  className="sr-only"
                >
                  Resource content
                </h2>

                <div
                  className="text-[var(--color-ink)] leading-8 transition-all duration-200"
                  style={{
                    fontSize: `${fontSize}px`,
                  }}
                >

                  {paragraphs.map(
                    (paragraph, index) => (
                      <p
                        key={index}
                        id={`section-${index + 1}`}
                        className="mb-7 scroll-mt-10"
                      >
                        {paragraph}
                      </p>
                    )
                  )}

                </div>

                {/* Source */}
                {resource.source_citation && (
                  <div className="mt-10 pt-6 border-t border-black/10">

                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                      Source citation
                    </p>

                    <p className="text-sm text-[var(--color-ink)]">
                      {resource.source_citation}
                    </p>

                  </div>
                )}

                {/* Bottom sharing */}
                <div className="mt-10 pt-6 border-t border-black/10">

                  <p className="font-serif text-lg text-[var(--color-navy)] mb-3">
                    Found this useful?
                  </p>

                  <p className="text-sm text-gray-600 mb-4">
                    Share this resource with someone
                    who may find it useful.
                  </p>

                  <div className="flex flex-wrap gap-2">

                    <button
                      onClick={shareWhatsApp}
                      className="px-4 py-2 text-sm font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
                    >
                      WhatsApp
                    </button>

                    <button
                      onClick={shareFacebook}
                      className="px-4 py-2 text-sm font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
                    >
                      Facebook
                    </button>

                    <button
                      onClick={shareX}
                      className="px-4 py-2 text-sm font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
                    >
                      X
                    </button>

                    <button
                      onClick={handleCopyLink}
                      className="px-4 py-2 text-sm font-bold border border-black/15 hover:bg-[var(--color-navy)] hover:text-white transition"
                    >
                      {copied
                        ? "✓ Copied"
                        : "Copy link"}
                    </button>

                  </div>

                </div>

              </section>

            </div>

          </div>

        </article>
      </main>
    </>
  )
}