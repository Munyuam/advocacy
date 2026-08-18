export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-[var(--color-navy)] focus:text-[var(--color-paper)] focus:px-4 focus:py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-amber)] focus:ring-offset-2"
    >
      Skip to main content
    </a>
  );
}
