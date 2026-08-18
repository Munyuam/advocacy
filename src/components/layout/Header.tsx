"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface User {
  id: string;
  email: string;
  full_name: string;
}

export function Header() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        // User not logged in
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, []);

  async function handleLogout() {
    const res = await fetch("/api/auth/logout", { method: "POST" });
    if (res.ok) {
      setUser(null);
      router.push("/");
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-[var(--color-navy)] bg-[var(--color-paper)]">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link 
          href="/" 
          className="text-2xl font-serif font-bold text-[var(--color-navy)] tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4"
          aria-label="Social Justice & Human Rights Platform Home"
        >
          Advocacy<span className="text-[var(--color-amber)]">.</span>
        </Link>

        <nav aria-label="Main Navigation" className="hidden md:flex items-center space-x-8">
          <Link 
            href="/campaigns" 
            className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-navy)] hover:underline underline-offset-8 decoration-2 decoration-[var(--color-amber)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4"
          >
            Campaigns
          </Link>
          <Link 
            href="/resources" 
            className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-navy)] hover:underline underline-offset-8 decoration-2 decoration-[var(--color-amber)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4"
          >
            Resources
          </Link>
          <Link 
            href="/about" 
            className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-navy)] hover:underline underline-offset-8 decoration-2 decoration-[var(--color-amber)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4"
          >
            About
          </Link>
          {user && (
            <Link 
              href="/account/dashboard" 
              className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-navy)] hover:underline underline-offset-8 decoration-2 decoration-[var(--color-amber)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4"
            >
              Dashboard
            </Link>
          )}
          <Link href="/search" className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-navy)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4">Search</Link>
        </nav>

        <div className="flex items-center space-x-4">
          {!loading && user && (
            <>
              <span className="hidden sm:inline text-sm text-[var(--color-ink)]">{user.email}</span>
              <button
                onClick={handleLogout}
                className="hidden sm:inline text-sm font-medium text-[var(--color-navy)] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4"
              >
                Logout
              </button>
            </>
          )}
          {!loading && !user && (
            <Link href="/account/login" className="hidden sm:inline-flex text-sm font-medium text-[var(--color-navy)] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4">
              Sign In
            </Link>
          )}
          <Button asChild variant="secondary" className="font-bold tracking-wide uppercase text-xs px-6 py-5">
            <Link href="/donate" aria-label="Donate now to our current campaigns">
              Donate
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
