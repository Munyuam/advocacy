"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface User {
  id?: string;
  email?: string;
}

export function Footer() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");

        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
      } finally {
        setLoading(false);
      }
    }

    checkSession();
  }, []);

  const handleSubscribe = async () => {
    if (!user?.email) {
      setMessage("Please log in to subscribe to our newsletter.");
      return;
    }

    setSubscribing(true);
    setMessage("");

    console.log("subscribing user: ", user.email);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user?.email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(
          data.error || "Unable to subscribe. Please try again."
        );
        return;
      }

      setMessage(
        data.message || "You have successfully subscribed!"
      );
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="bg-[var(--color-navy)] text-[var(--color-paper)] pt-16 pb-8 border-t-4 border-[var(--color-amber)]">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

        {/* Brand */}
        <div className="space-y-4">
          <Link
            href="/"
            className="text-2xl font-serif font-bold tracking-tight text-[var(--color-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-navy)]"
          >
            Advocacy
            <span className="text-[var(--color-amber)]">.</span>
          </Link>

          <p className="text-sm leading-relaxed opacity-80">
            A global platform dedicated to advancing social justice and
            securing human rights for all. We investigate, report, and act.
          </p>
        </div>

        {/* Campaigns */}
        <div>
          <h2 className="font-serif text-lg font-bold mb-4 text-[var(--color-amber)]">
            Campaigns
          </h2>

          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/campaigns/childrens-rights"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Children's Rights
              </Link>
            </li>

            <li>
              <Link
                href="/campaigns/gender-equality"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Gender Equality
              </Link>
            </li>

            <li>
              <Link
                href="/campaigns/climate-justice"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Climate Justice
              </Link>
            </li>

            <li>
              <Link
                href="/campaigns/refugee-support"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Refugee Support
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className="font-serif text-lg font-bold mb-4 text-[var(--color-amber)]">
            Resources
          </h2>

          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/resources"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Articles
              </Link>
            </li>

            <li>
              <Link
                href="/resources"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Case Studies
              </Link>
            </li>

            <li>
              <Link
                href="/resources"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Policy Briefs
              </Link>
            </li>

            <li>
              <Link
                href="/resources/research-reports"
                className="hover:underline hover:text-[var(--color-amber)] flex items-center gap-2"
              >
                Research Reports

                <span className="text-[10px] uppercase bg-[var(--color-amber)] text-[var(--color-navy)] px-1 font-bold">
                  Premium
                </span>
              </Link>
            </li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h2 className="font-serif text-lg font-bold mb-4 text-[var(--color-amber)]">
            About Us
          </h2>

          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/about/mission"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Mission
              </Link>
            </li>

            <li>
              <a
                href="https://discord.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Our Community Forum
              </a>
            </li>


            <li>
              <Link
                href="/about/contact"
                className="hover:underline hover:text-[var(--color-amber)]"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="container mx-auto px-4 pt-8 border-t border-[var(--color-paper)]/20 text-xs text-[var(--color-paper)]/60 flex flex-col md:flex-row justify-between items-center gap-4">

        <p>
          &copy; {new Date().getFullYear()} Social Justice & Human Rights
          Platform. All rights reserved.
        </p>

        <div className="flex flex-col md:flex-row items-center gap-6">

          {/* Newsletter */}
          <div className="flex flex-col items-end gap-2">
            {loading ? (
              <span className="text-[var(--color-paper)]/50">
                Checking account...
              </span>
            ) : user?.email ? (
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-paper)]/70">
                  {user.email}
                </span>

                <button
                  type="button"
                  onClick={handleSubscribe}
                  disabled={subscribing}
                  className="bg-[var(--color-amber)] text-[var(--color-navy)] px-3 py-2 font-bold rounded-none hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {subscribing ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-paper)]/60">
                  Want to receive updates?
                </span>

                <Link
                  href="/login"
                  className="text-[var(--color-amber)] font-semibold hover:underline"
                >
                  Log in to subscribe
                </Link>
              </div>
            )}

            {message && (
              <p
                className={`text-xs ${
                  message.toLowerCase().includes("success")
                    ? "text-green-300"
                    : "text-[var(--color-paper)]/70"
                }`}
              >
                {message}
              </p>
            )}
          </div>

          {/* Legal */}
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="hover:text-[var(--color-paper)]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="hover:text-[var(--color-paper)]"
            >
              Terms of Service
            </Link>

            <Link
              href="/accessibility"
              className="hover:text-[var(--color-paper)]"
            >
              Accessibility Statement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}